import art from "@/data/art.json";
import type { ArtKey } from "@/data/characters";
import { cn } from "@/lib/utils";

type PosterProps = {
  slug: ArtKey;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
};

export function Poster({
  slug,
  alt,
  sizes,
  priority = false,
  className,
  imgClassName,
}: PosterProps) {
  const data = art[slug];
  const largest = data.widths[data.widths.length - 1];
  const srcSet = (ext: "avif" | "webp") =>
    data.widths.map((w) => `/art/${slug}-${w}.${ext} ${w}w`).join(", ");

  return (
    <picture className={cn("block h-full w-full", className)}>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet("webp")} sizes={sizes} />
      <img
        src={`/art/${slug}-${largest}.webp`}
        width={largest}
        height={Math.round((largest * 16) / 9)}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={cn("h-full w-full object-cover", imgClassName)}
        style={{
          backgroundImage: `url(${data.lqip})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
    </picture>
  );
}
