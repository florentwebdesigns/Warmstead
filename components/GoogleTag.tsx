import Script from "next/script";
import { googleTagIds } from "@/lib/analytics";

/**
 * Loads the Google tag for every configured ID. Links sessions across to
 * Shopify's checkout so ad clicks are credited with the purchase there.
 */
export function GoogleTag() {
  if (googleTagIds.length === 0) return null;
  const config = googleTagIds.map((id) => `gtag('config', ${JSON.stringify(id)});`).join("\n");
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${googleTagIds[0]}`} strategy="afterInteractive" />
      <Script id="google-tag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('set', 'linker', { domains: ['warmstead.org', 'myshopify.com', 'shopify.com'], accept_incoming: true });
${config}`}
      </Script>
    </>
  );
}
