import Image from "next/image";
import Link from "next/link";
import { gallery } from "./places";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12 sm:py-16">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
        Places Around the World
      </h1>
      <p className="mt-4 text-lg text-muted">Places I want to see one day.</p>

      <ul className="mt-10 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map(({ country, city, place, photo }, index) => (
          <li key={photo.source}>
            <Link href={`${country.href}#${place.id}`} className="group block">
              <Image
                src={photo.image}
                alt={photo.alt}
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                loading={index < 3 ? "eager" : "lazy"}
                className="aspect-[3/2] w-full rounded-lg object-cover"
              />
              <p className="mt-3 font-semibold group-hover:text-accent">
                {place.name}
              </p>
              <p className="text-sm text-muted">
                {city.name}, {country.name}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
