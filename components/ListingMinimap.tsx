"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import DirectionsLink from "@/components/DirectionsLink";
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
  const frameRef = useRef<HTMLDivElement>(null);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    const node = frameRef.current;
    if (!node) return;

    const reveal = () => setShowMap(true);
    if (!("IntersectionObserver" in window)) {
      reveal();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal();
          observer.disconnect();
        }
      },
      { rootMargin: "120px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (!listingHasMap(listing)) return null;

  const label = listingMapLabel(listing);
  const directions = listingDirectionsUrl(listing);
  if (!directions) return null;

  return (
    <div className="listing-minimap">
      {hasCoordinates(listing) ? (
        <div
          className="listing-minimap-frame"
          role="img"
          aria-label={label}
          title={label}
          ref={frameRef}
        >
          {showMap &&
            minimapTiles(listing.latitude, listing.longitude).map((tile) => (
              <img
                key={tile.key}
                className="listing-minimap-tile"
                src={tile.url}
                alt=""
                width={256}
                height={256}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                draggable={false}
                style={{ left: tile.left, top: tile.top }}
              />
            ))}
          <noscript>
            {minimapTiles(listing.latitude, listing.longitude).map((tile) => (
              <img
                key={tile.key}
                className="listing-minimap-tile"
                src={tile.url}
                alt=""
                width={256}
                height={256}
                decoding="async"
                draggable={false}
                style={{ left: tile.left, top: tile.top }}
              />
            ))}
          </noscript>
          <span className="listing-minimap-pin" aria-hidden="true" />
        </div>
      ) : (
        <div className="listing-minimap-frame" ref={frameRef}>
          {showMap && (
            <iframe
              className="listing-minimap-embed"
              title={label}
              aria-label={label}
              src={listingEmbedUrl(listing) ?? undefined}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}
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
        <DirectionsLink listing={listing} />
      </p>
    </div>
  );
}
