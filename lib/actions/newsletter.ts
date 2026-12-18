"use server";

export type NewsletterState = { status: "idle" | "success" | "error"; message: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Subscribes an email to Shopify marketing. Uses the Admin API (server-only
 * token) because the Storefront API cannot subscribe a customer without
 * creating an account and password.
 */
export async function subscribe(_: NewsletterState, form: FormData): Promise<NewsletterState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (form.get("company")) return { status: "success", message: "You're on the list." }; // honeypot
  if (!EMAIL.test(email) || email.length > 254) {
    return { status: "error", message: "Enter an email address like name@example.com." };
  }

  const domain = process.env.SHOPIFY_STORE_DOMAIN?.replace(/^https?:\/\//, "");
  const adminToken = process.env.SHOPIFY_ADMIN_ACCESS_TOKEN;
  if (!domain || !adminToken) {
    console.warn("[newsletter] SHOPIFY_ADMIN_ACCESS_TOKEN is not set; signup not stored.");
    return { status: "error", message: "Sign-ups open soon. Please check back shortly." };
  }

  const version = process.env.SHOPIFY_ADMIN_API_VERSION || "2026-10";
  const consent = { marketingState: "SUBSCRIBED", marketingOptInLevel: "SINGLE_OPT_IN" };

  async function admin(query: string, variables: Record<string, unknown>) {
    const res = await fetch(`https://${domain}/admin/api/${version}/graphql.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": adminToken! },
      body: JSON.stringify({ query, variables }),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Admin API ${res.status}`);
    return res.json();
  }

  try {
    const created = await admin(
      `mutation($input: CustomerInput!) { customerCreate(input: $input) { customer { id } userErrors { field message } } }`,
      { input: { email, emailMarketingConsent: consent, tags: ["newsletter", "warmstead-site"] } },
    );
    const errors = created?.data?.customerCreate?.userErrors ?? [];
    if (errors.length) {
      // Already a customer: update their consent instead.
      const found = await admin(`query($q: String!) { customers(first: 1, query: $q) { nodes { id } } }`, { q: `email:${email}` });
      const id = found?.data?.customers?.nodes?.[0]?.id;
      if (!id) throw new Error(errors.map((e: { message: string }) => e.message).join("; "));
      await admin(
        `mutation($input: CustomerEmailMarketingConsentUpdateInput!) { customerEmailMarketingConsentUpdate(input: $input) { userErrors { message } } }`,
        { input: { customerId: id, emailMarketingConsent: consent } },
      );
    }
    return { status: "success", message: "You're on the list. A little more cozy is on its way." };
  } catch (error) {
    console.error("[newsletter]", error);
    return { status: "error", message: "That didn't go through. Please try again in a moment." };
  }
}
