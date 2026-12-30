#!/usr/bin/env node
/**
 * Optimises the supplied tutoring photographs into public/photos/.
 *
 * Sources live in assets/source-photos/ (Next does not serve files from there);
 * this writes a banner crop and an inline width for each, so pages never
 * download a 2x file to render a small one. Banner crops are also written as
 * WebP, including a 800px-wide file for phones.
 */
import { mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "photos");
mkdirSync(out, { recursive: true });

const photos = [
  { src: "assets/source-photos/tutor-and-student.jpg", name: "tutor-and-student" },
  { src: "assets/source-photos/one-to-one-instruction.jpg", name: "one-to-one-instruction" },
  { src: "assets/source-photos/online-tutoring.jpg", name: "online-tutoring" },
];

async function writeBanner(input, name, width, height, suffix) {
  const pipeline = () =>
    sharp(input)
      .resize({ width, height, fit: "cover", position: "north", kernel: "lanczos3" })
      .sharpen({ sigma: 0.7 });

  await pipeline()
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(join(out, `${name}-banner${suffix}.jpg`));
  await pipeline()
    .webp({ quality: 72 })
    .toFile(join(out, `${name}-banner${suffix}.webp`));
}

for (const photo of photos) {
  const input = join(root, photo.src);

  // Banner crop: wide, upscaled with a sharpening pass since the sources are
  // small. Cropped from the top so faces survive the 2.4:1 letterbox.
  await writeBanner(input, photo.name, 1800, 760, "");
  await writeBanner(input, photo.name, 800, 338, "-800");

  // Inline width for use inside content columns, at native resolution.
  await sharp(input)
    .resize({ width: 900, withoutEnlargement: true })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(join(out, `${photo.name}.jpg`));

  await sharp(input)
    .resize({ width: 900, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(join(out, `${photo.name}.webp`));
}

console.log(`Optimised ${photos.length} photos into public/photos/.`);
