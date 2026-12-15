// next/image loader for the static export (GitHub Pages has no image
// server). Pages ask for "/images/<file>" and get the resized WebP copies
// that scripts/optimize-images.mjs writes to public/_img/ before each build.
// `npm run dev` has no such copies, so it keeps the original files.
import { variantPath } from "./imageWidths.mjs"

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const at = src.indexOf("/images/")
  if (process.env.NODE_ENV === "development" || at === -1) {
    return `${src}${src.includes("?") ? "&" : "?"}w=${width}`
  }
  const prefix = src.slice(0, at)
  const name = decodeURIComponent(src.slice(at + "/images/".length))
  return `${prefix}${variantPath(name, width)}`
}
