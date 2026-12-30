import manifest from "@/data/listing-banners.json";
import type { Listing } from "@/lib/listings";

const banners = manifest as Record<string, string>;

/** Same-origin banner when the build cached one; otherwise the remote listing photo. */
export function listingBannerSrc(listing: Listing): string {
  return banners[listing.slug] || listing.photo || listing.streetView || "";
}
