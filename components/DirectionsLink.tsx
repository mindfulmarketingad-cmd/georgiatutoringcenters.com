import type { Listing } from "@/lib/listings";
import { hasCoordinates, listingDirectionsUrl, listingStreetAddress } from "@/lib/map";

export default function DirectionsLink({ listing }: { listing: Listing }) {
  const href = listingDirectionsUrl(listing);
  if (!href) return null;

  const address = listingStreetAddress(listing);

  return (
    <a
      className="btn btn--ghost btn--sm"
      href={href}
      data-directions=""
      data-lat={hasCoordinates(listing) ? String(listing.latitude) : undefined}
      data-lng={hasCoordinates(listing) ? String(listing.longitude) : undefined}
      data-address={address || undefined}
      data-name={listing.name}
    >
      Get directions
    </a>
  );
}
