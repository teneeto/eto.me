/** Maps an image name to the files written by scripts/optimize-images.mjs. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return `/images/${src}-${width}.webp`;
}
