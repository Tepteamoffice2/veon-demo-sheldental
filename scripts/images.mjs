// One-off: crop and encode client photos into public/images (AVIF + WebP, several widths).
// Usage: node scripts/images.mjs <folder with downloaded originals>
import sharp from "sharp";
import path from "node:path";
const src = process.argv[2];
const out = path.resolve("public/images");
const jobs = [
  // name, file, crop (left, top, width, height) or null, widths
  ["hero", "hero-v.png", { left: 0, top: 0, width: 1075, height: 900 }, [480, 768, 1075]],
  ["mykhailo", "mykhailo.jpg", { left: 200, top: 0, width: 1600, height: 2000 }, [400, 800]],
  ["ivan", "ivan.jpg", { left: 200, top: 0, width: 1600, height: 2000 }, [400, 800]],
  ["zahorodnyi", "zahorodnyi.jpg", { left: 300, top: 0, width: 1600, height: 2000 }, [400, 800]],
  ["sonyk", "sonyk.jpg", { left: 250, top: 0, width: 1600, height: 2000 }, [400, 800]],
  ["team", "team.jpg", null, [640, 1340]],
];
for (const [name, file, crop, widths] of jobs) {
  for (const w of widths) {
    let img = sharp(path.join(src, file));
    if (crop) img = img.extract(crop);
    img = img.resize({ width: w });
    await img.clone().avif({ quality: 52 }).toFile(path.join(out, `${name}-${w}.avif`));
    await img.clone().webp({ quality: 74 }).toFile(path.join(out, `${name}-${w}.webp`));
  }
}
console.log("ok");
