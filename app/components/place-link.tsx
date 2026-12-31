import Link from "next/link";
import type { Country, Photo, Place } from "../content/types";
import { Figure } from "./figure";

export function PlaceLink({
  country,
  place,
  photo = place.hero,
  ratio,
  sizes,
  className = "",
}: {
  country: Country;
  place: Place;
  photo?: Photo;
  ratio?: string;
  sizes?: string;
  className?: string;
}) {
  return (
    <Link
      id={place.slug}
      href={`${country.href}/${place.slug}`}
      className={`group block ${className}`}
    >
      <div className="overflow-clip">
        <Figure
          photo={photo}
          ratio={ratio}
          sizes={sizes}
          className="transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <h4 className="mt-5 font-serif text-3xl leading-tight font-semibold underline-offset-4 group-hover:underline sm:text-4xl">
        {place.name}
      </h4>
      <p className="mt-2 max-w-prose leading-7">{place.tagline}</p>
    </Link>
  );
}
