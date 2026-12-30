#!/usr/bin/env node
/**
 * Downloads listing banner photos and writes same-origin WebP files.
 * Partner-page LCP was a cross-origin Street View JPEG; a local banner
 * starts on the already-open site connection and is smaller to decode.
 *
 * Failures are skipped so a blocked remote host cannot fail the build.
 * The page then falls back to the original remote URL.
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(readFileSync(join(root, "data", "listings.json"), "utf8"));
const outDir = join(root, "public", "listing-banners");
const manifestPath = join(root, "data", "listing-banners.json");
mkdirSync(outDir, { recursive: true });

const CONCURRENCY = 8;
const listings = data.listings ?? [];
const manifest = {};
let done = 0;
let failed = 0;

async function fetchImage(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0", Accept: "image/*" },
    redirect: "follow",
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const type = response.headers.get("content-type") || "";
  if (!type.startsWith("image/")) throw new Error(`not an image: ${type}`);
  return Buffer.from(await response.arrayBuffer());
}

async function cacheOne(listing) {
  const source = listing.photo || listing.streetView;
  if (!source) return;
  const dest = join(outDir, `${listing.slug}.webp`);
  try {
    if (!existsSync(dest)) {
      const input = await fetchImage(source);
      await sharp(input)
        .rotate()
        .resize({ width: 800, height: 500, fit: "cover", withoutEnlargement: true })
        .webp({ quality: 72 })
        .toFile(dest);
    }
    manifest[listing.slug] = `/listing-banners/${listing.slug}.webp`;
    done += 1;
  } catch (error) {
    failed += 1;
    if (failed <= 8) {
      console.warn(`Skip ${listing.slug}: ${error.message}`);
    }
  }
}

for (let i = 0; i < listings.length; i += CONCURRENCY) {
  await Promise.all(listings.slice(i, i + CONCURRENCY).map(cacheOne));
}

writeFileSync(manifestPath, JSON.stringify(manifest));
console.log(`Cached ${done} listing banners, skipped ${failed}.`);
