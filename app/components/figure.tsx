import Image from "next/image";
import type { Photo } from "../content/types";

export function Figure({
  photo,
  caption,
  ratio = "aspect-[3/2]",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
  fill = false,
}: {
  photo: Photo;
  caption?: string;
  ratio?: string;
  sizes?: string;
  className?: string;
  // On large screens, stretch to the height of the neighboring column.
  fill?: boolean;
}) {
  return (
    <figure className={`reveal ${fill ? "lg:relative" : ""} ${className}`}>
      <Image
        src={photo.image}
        alt={photo.alt}
        sizes={sizes}
        placeholder="blur"
        className={`${ratio} w-full object-cover ${fill ? "lg:absolute lg:inset-0 lg:aspect-auto lg:h-full" : ""}`}
      />
      {caption && (
        <figcaption className="mt-3 text-sm leading-6 opacity-75">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
