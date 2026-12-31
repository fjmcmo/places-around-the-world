import { cities } from "./places";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16 sm:py-24">
      <header>
        <p className="font-medium text-accent">Places Around the World</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Muslim Spain
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-8 text-muted">
          Places I want to visit in Córdoba, Toledo and Granada.
        </p>
      </header>

      {cities.map((city) => (
        <section key={city.name} className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-b-2 border-accent pb-3">
            <h2 className="text-2xl font-semibold">{city.name}</h2>
            <p className="text-muted">Muslim rule: {city.muslimRule}</p>
          </div>
          <ul className="divide-y divide-line">
            {city.places.map((place) => (
              <li key={place.name} className="py-6">
                <h3 className="text-lg font-semibold">{place.name}</h3>
                <p className="mt-1 text-sm text-muted">{place.built}</p>
                <p className="mt-2 leading-7">{place.description}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
