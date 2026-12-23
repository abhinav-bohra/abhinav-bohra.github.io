// Renders a single-color image in the given color, using its alpha as a mask.
export function TintedIcon({ src, color }: { src: string; color: string }) {
  const mask = `url("${src}") center / contain no-repeat`
  return (
    <span
      aria-hidden="true"
      className="block h-8 w-8 dark:brightness-110"
      style={{ backgroundColor: color, mask, WebkitMask: mask }}
    />
  )
}
