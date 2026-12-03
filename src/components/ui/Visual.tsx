import Image from "next/image";
import type { Media } from "@/data/types";
import { ArtPlaceholder, type ArtTone } from "@/components/brand/ArtPlaceholder";

interface VisualProps {
  media: Media;
  /** Override the art colours (ventures use their brand tone). */
  tone?: ArtTone;
  /** Above-the-fold image: preload. */
  priority?: boolean;
  sizes?: string;
  className?: string;
}

/**
 * The one way to render media. Fills its (relatively positioned) parent.
 * Real assets (`src` / `video`) win; otherwise the media renders as the
 * tagged procedural placeholder so nothing is ever a broken image.
 */
export function Visual({ media, tone, priority, sizes = "100vw", className }: VisualProps) {
  if (media.video) {
    return (
      <video
        className="absolute inset-0 size-full object-cover"
        src={media.video.src}
        poster={media.video.poster}
        aria-label={media.alt}
        muted
        loop
        playsInline
        preload="none"
      />
    );
  }
  if (media.src) {
    return (
      <Image
        src={media.src}
        alt={media.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={className ?? "object-cover"}
      />
    );
  }
  return (
    <ArtPlaceholder
      art={media.art ?? "structure"}
      alt={media.alt}
      tone={tone}
      tagged={media.status === "placeholder"}
    />
  );
}
