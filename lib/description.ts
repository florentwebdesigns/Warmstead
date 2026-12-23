import "server-only";
import sanitizeHtml from "sanitize-html";

/**
 * Product descriptions arrive from Shopify as raw HTML, and supplier imports
 * (DSers, AliExpress) bring inline fonts, colours, background fills, stacked
 * banner images and empty spacer paragraphs with them. This keeps only the
 * text structure (paragraphs, lists, tables, emphasis, links), drops images
 * and styling, and splits the result on its headings so the product page can
 * show a short intro and tidy, collapsible sections.
 */

export type DescriptionSection = { title: string; html: string };
export type ProductDescription = { intro: string; sections: DescriptionSection[] };

const INTRO_MAX_CHARS = 420;

function clean(html: string) {
  return sanitizeHtml(html, {
    allowedTags: ["p", "br", "ul", "ol", "li", "strong", "em", "h3", "table", "thead", "tbody", "tr", "th", "td", "a"],
    allowedAttributes: { a: ["href"] },
    allowedSchemes: ["http", "https", "mailto"],
    transformTags: { h1: "h3", h2: "h3", h4: "h3", h5: "h3", h6: "h3", b: "strong", i: "em" },
    nonTextTags: ["style", "script", "textarea", "option", "noscript", "title", "meta"],
    // Drop elements left empty once images and spacers are gone.
    exclusiveFilter: (frame) => ["p", "li", "h3", "strong", "em", "ul", "ol"].includes(frame.tag) && !frame.text.trim(),
  })
    .replace(/(?:&nbsp;|\u00a0)+/g, " ")
    .replace(/(<br \/>\s*){2,}/g, "<br />")
    .trim();
}

const textOf = (html: string) => sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} }).replace(/\s+/g, " ").trim();

/** "SPECIFICATIONS" reads as shouting; show it as "Specifications". */
function tidyTitle(raw: string) {
  const t = textOf(raw).replace(/[:：]\s*$/, "");
  if (!t) return "Details";
  return t.length > 3 && t === t.toUpperCase() ? t.charAt(0) + t.slice(1).toLowerCase() : t;
}

export function parseDescription(html: string): ProductDescription {
  const parts = clean(html || "").split(/<h3>([\s\S]*?)<\/h3>/);
  let intro = parts[0].trim();
  const sections: DescriptionSection[] = [];

  for (let i = 1; i < parts.length; i += 2) {
    const body = (parts[i + 1] ?? "").trim();
    if (textOf(body)) sections.push({ title: tidyTitle(parts[i]), html: body });
  }

  // Only a short, plain opening belongs above the add-to-bag button.
  const introText = textOf(intro);
  const plainIntro = !/<(ul|ol|table)\b/.test(intro);
  if (introText && (introText.length > INTRO_MAX_CHARS || !plainIntro)) {
    sections.unshift({ title: "Description", html: intro });
    intro = "";
  }

  return { intro: introText ? intro : "", sections };
}

/** A plain-text summary for search results and link previews (the intro, else the first section). */
export function descriptionSummary(html: string, max = 160) {
  const { intro, sections } = parseDescription(html);
  const text = textOf(intro || sections[0]?.html || "");
  if (text.length <= max) return text;
  return text.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}
