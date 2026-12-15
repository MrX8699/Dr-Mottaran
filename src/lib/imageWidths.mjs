// Widths the site's images are resized to for the live site. Shared by
// next.config.js (the srcset widths next/image asks for) and
// scripts/optimize-images.mjs (the files it writes), so every width a
// page asks for exists.
export const deviceSizes = [640, 828, 1080, 1280, 1920]
export const imageSizes = [384]
export const allWidths = [...imageSizes, ...deviceSizes]

// "/images/Fieda Nuoto.jpg" + 640 -> "/_img/Fieda-Nuoto-640.webp"
export function variantPath(name, width) {
  const base = name.replace(/\.[^.]+$/, "").replace(/[^A-Za-z0-9_-]+/g, "-")
  return `/_img/${base}-${width}.webp`
}
