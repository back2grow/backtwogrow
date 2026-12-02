/*
 * Brand marks from the Back2grow manual (2024), served as cached SVG files and
 * painted with CSS masks so they still follow `currentColor` (text-* classes)
 * without inlining the long vector paths into every page's HTML.
 */
type Props = { className?: string };

const base = "inline-block bg-current [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]";

export function Wordmark({ className = "" }: Props) {
  return (
    <span
      role="img"
      aria-label="Back2grow"
      className={`${base} aspect-[461/202] ${className}`}
      style={{ maskImage: "url(/brand/logo-wordmark.svg)", WebkitMaskImage: "url(/brand/logo-wordmark.svg)" }}
    />
  );
}

export function Isotype({ className = "" }: Props) {
  return (
    <span
      aria-hidden="true"
      className={`${base} aspect-square ${className}`}
      style={{ maskImage: "url(/brand/logo-isotype.svg)", WebkitMaskImage: "url(/brand/logo-isotype.svg)" }}
    />
  );
}
