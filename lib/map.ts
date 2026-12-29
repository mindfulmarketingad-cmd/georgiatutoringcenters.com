import type { Listing } from "@/lib/listings";

const TILE = 256;

export function hasCoordinates(
  listing: Listing
): listing is Listing & { latitude: number; longitude: number } {
  return (
    typeof listing.latitude === "number" &&
    typeof listing.longitude === "number" &&
    Number.isFinite(listing.latitude) &&
    Number.isFinite(listing.longitude) &&
    listing.latitude >= -90 &&
    listing.latitude <= 90 &&
    listing.longitude >= -180 &&
    listing.longitude <= 180
  );
}

/** Street-level address only. City alone is not enough to pin a map. */
export function listingStreetAddress(listing: Listing): string {
  if (listing.fullAddress?.trim()) return listing.fullAddress.trim();
  if (listing.street?.trim()) {
    return [listing.street, listing.city, listing.state, listing.postalCode]
      .filter((part) => part && String(part).trim())
      .join(", ");
  }
  return "";
}

export function listingHasMap(listing: Listing): boolean {
  return hasCoordinates(listing) || Boolean(listingStreetAddress(listing));
}

export function listingStateAbbr(listing: Listing): string {
  const state = listing.state?.trim() ?? "";
  if (/^georgia$/i.test(state) || /^ga$/i.test(state)) return "GA";
  if (state.length === 2) return state.toUpperCase();
  return state || "GA";
}

export function listingMapLabel(listing: Listing): string {
  return `Map of ${listing.name} in ${listing.city}, ${listingStateAbbr(listing)}`;
}

export function listingDirectionsUrl(listing: Listing): string | null {
  if (hasCoordinates(listing)) {
    return `https://www.google.com/maps/dir/?api=1&destination=${listing.latitude},${listing.longitude}`;
  }
  const address = listingStreetAddress(listing);
  if (!address) return null;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
}

export function listingEmbedUrl(listing: Listing): string | null {
  if (hasCoordinates(listing)) {
    return `https://www.google.com/maps?q=${listing.latitude},${listing.longitude}&z=15&output=embed`;
  }
  const address = listingStreetAddress(listing);
  if (!address) return null;
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&z=15&output=embed`;
}

function lngToWorldX(lng: number, zoom: number) {
  return ((lng + 180) / 360) * TILE * 2 ** zoom;
}

function latToWorldY(lat: number, zoom: number) {
  const clamped = Math.max(-85.05112878, Math.min(85.05112878, lat));
  const rad = (clamped * Math.PI) / 180;
  const y = Math.log(Math.tan(rad) + 1 / Math.cos(rad));
  return ((1 - y / Math.PI) / 2) * TILE * 2 ** zoom;
}

export type MinimapTile = {
  key: string;
  left: string;
  top: string;
  url: string;
};

/**
 * OSM tiles covering a reserved-height minimap, positioned from the pin at
 * the centre so the markup does not depend on the rendered width.
 */
export function minimapTiles(lat: number, lng: number, zoom = 15): MinimapTile[] {
  const cx = lngToWorldX(lng, zoom);
  const cy = latToWorldY(lat, zoom);
  const halfW = 720;
  const halfH = 160;
  const worldTiles = 2 ** zoom;
  const firstX = Math.floor((cx - halfW) / TILE);
  const lastX = Math.floor((cx + halfW) / TILE);
  const firstY = Math.floor((cy - halfH) / TILE);
  const lastY = Math.floor((cy + halfH) / TILE);
  const tiles: MinimapTile[] = [];

  for (let x = firstX; x <= lastX; x++) {
    for (let y = firstY; y <= lastY; y++) {
      if (y < 0 || y >= worldTiles) continue;
      const wrappedX = ((x % worldTiles) + worldTiles) % worldTiles;
      tiles.push({
        key: `${zoom}-${wrappedX}-${y}`,
        left: `calc(50% + ${x * TILE - cx}px)`,
        top: `calc(50% + ${y * TILE - cy}px)`,
        url: `https://tile.openstreetmap.org/${zoom}/${wrappedX}/${y}.png`,
      });
    }
  }

  return tiles;
}
