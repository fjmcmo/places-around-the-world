import type { Metadata } from "next";
import Image from "next/image";
import { spain } from "../places";

export const metadata: Metadata = {
  title: "Spain | Places Around the World",
  description: "Places I want to visit in Córdoba, Granada and Valencia.",
};

export default function SpainPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12 sm:py-16">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        Spain
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-muted">
        Muslim Spain in Córdoba and Granada, and soccer in Valencia.
      </p>

      {spain.cities.map((city) => (
        <section key={city.name} className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-b-2 border-accent pb-3">
            <h2 className="text-2xl font-semibold">{city.name}</h2>
            {city.muslimRule && (
              <p className="text-muted">Muslim rule: {city.muslimRule}</p>
            )}
          </div>
          <ul className="mt-8 space-y-10">
            {city.places.map((place) => (
              <li
                key={place.id}
                id={place.id}
                className="grid scroll-mt-6 items-center gap-5 md:grid-cols-2 md:gap-10"
              >
                <Image
                  src={place.photos[0].image}
                  alt={place.photos[0].alt}
                  sizes="(min-width: 1152px) 532px, (min-width: 768px) 50vw, 100vw"
                  className="aspect-[3/2] w-full rounded-lg object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold">{place.name}</h3>
                  <p className="mt-1 text-sm text-muted">{place.built}</p>
                  <p className="mt-3 max-w-prose leading-7">{place.summary}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
