// Resizes source images into the widths that lib/image-loader.ts asks for. Keep them in step with next.config.ts.
// Usage: node scripts/optimize-images.mjs <folder with originals>
// Writing new WebP files also drops camera metadata such as GPS coordinates.
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [384];
const source = process.argv[2];
const target = path.resolve("public/images");

if (!source) {
  console.error("Usage: node scripts/optimize-images.mjs <folder with originals>");
  process.exit(1);
}

await mkdir(target, { recursive: true });

for (const file of await readdir(source)) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  const name = path.parse(file).name;
  for (const width of WIDTHS) {
    await sharp(path.join(source, file))
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(path.join(target, `${name}-${width}.webp`));
  }
}
