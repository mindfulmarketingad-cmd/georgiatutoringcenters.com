/** Client-safe phone helpers. Kept out of listings.ts so the directory JSON stays off the client bundle. */
export function formatPhoneHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
