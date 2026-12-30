/** Amazon Associates tracking ID required on every Amazon outbound link. */
export const AMAZON_TAG = "mindfulmar026-20";

export const AFFILIATE_REL = "sponsored nofollow noopener";

export const AFFILIATE_DISCLOSURE =
  "As an Amazon Associate we earn from qualifying purchases. Some links are affiliate links.";

/** Search URL only. Product pages are used only after the ASIN is verified. */
export function amazonSearchUrl(query: string): string {
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${AMAZON_TAG}`;
}

export function isAmazonHref(href: string): boolean {
  return href.startsWith("https://www.amazon.com/");
}
