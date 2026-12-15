// Writes resized WebP copies of public/images/* to public/_img/ (gitignored)
// for every width in src/lib/imageWidths.mjs, never wider than the original.
// Runs before `npm run build` (the "prebuild" script); the image loader
// (src/lib/imageLoader.ts) points next/image at these files.
import { mkdir, readdir, rm } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"
import { allWidths, variantPath } from "../src/lib/imageWidths.mjs"

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const inDir = path.join(root, "public", "images")
const outDir = path.join(root, "public", "_img")

await rm(outDir, { recursive: true, force: true })
await mkdir(outDir, { recursive: true })

const files = (await readdir(inDir)).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
for (const file of files) {
  const input = sharp(path.join(inDir, file)).rotate()
  const { width: original } = await input.metadata()
  for (const width of allWidths) {
    const out = path.join(root, "public", variantPath(file, width))
    await input
      .clone()
      .resize({ width: Math.min(width, original) })
      .webp({ quality: 72, effort: 5 })
      .toFile(out)
  }
}
console.log(`optimize-images: ${files.length} images x ${allWidths.length} widths written to public/_img`)
