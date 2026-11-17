import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

/** True for the generated artwork in /public/placeholders. */
export function isPlaceholderImage(src: string | null | undefined) {
  return !src || src.startsWith("/placeholders/");
}

/**
 * Image with a consistent treatment. SVG placeholders bypass the optimizer
 * (they are vectors); real photography is optimized by next/image.
 * Placeholders carry a small tag so they're never mistaken for final assets.
 */
export function MediaImage({
  src,
  alt,
  className,
  tag = true,
  ...rest
}: Omit<ImageProps, "src"> & { src: string | null | undefined; tag?: boolean }) {
  const resolved = src ?? "/placeholders/og-default.svg";
  const placeholder = isPlaceholderImage(src);
  return (
    <>
      <Image
        src={resolved}
        alt={alt}
        unoptimized={resolved.endsWith(".svg")}
        className={cn("object-cover", className)}
        {...rest}
      />
      {placeholder && tag ? <PlaceholderTag /> : null}
    </>
  );
}

export function PlaceholderTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "pointer-events-none absolute bottom-3 left-3 z-10 rounded-full border border-white/25 bg-kingdom/60 px-2.5 py-1 text-[0.6875rem] font-medium text-white/85 backdrop-blur-sm",
        className,
      )}
    >
      Placeholder image
    </span>
  );
}
