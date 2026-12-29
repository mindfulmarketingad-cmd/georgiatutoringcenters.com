/* eslint-disable @next/next/no-img-element */
import type { Listing } from "@/lib/listings";
import {
  hasCoordinates,
  listingDirectionsUrl,
  listingEmbedUrl,
  listingHasMap,
  listingMapLabel,
  minimapTiles,
} from "@/lib/map";

export default function ListingMinimap({ listing }: { listing: Listing }) {
  if (!listingHasMap(listing)) return null;

  const label = listingMapLabel(listing);
  const directions = listingDirectionsUrl(listing);
  if (!directions) return null;

  return (
    <div className="listing-minimap">
      {hasCoordinates(listing) ? (
        <div className="listing-minimap-frame" role="img" aria-label={label} title={label}>
          {minimapTiles(listing.latitude, listing.longitude).map((tile) => (
            <img
              key={tile.key}
              className="listing-minimap-tile"
              src={tile.url}
              alt=""
              width={256}
              height={256}
              loading="lazy"
              decoding="async"
              draggable={false}
              style={{ left: tile.left, top: tile.top }}
            />
          ))}
          <span className="listing-minimap-pin" aria-hidden="true" />
        </div>
      ) : (
        <div className="listing-minimap-frame">
          <iframe
            className="listing-minimap-embed"
            title={label}
            aria-label={label}
            src={listingEmbedUrl(listing) ?? undefined}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      )}
      {hasCoordinates(listing) ? (
        <p className="listing-minimap-credit">
          Map data &copy;{" "}
          <a href="https://www.openstreetmap.org/copyright" rel="noopener noreferrer" target="_blank">
            OpenStreetMap
          </a>{" "}
          contributors.
        </p>
      ) : null}
      <p className="listing-minimap-actions">
        <a
          className="btn btn--ghost btn--sm"
          href={directions}
          rel="noopener noreferrer"
          target="_blank"
        >
          Get directions
        </a>
      </p>
    </div>
  );
}
