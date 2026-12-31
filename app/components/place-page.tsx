import Link from "next/link";
import type { Country, Place } from "../content/types";
import { AsideNote } from "./aside-note";
import { Figure } from "./figure";
import { Hero } from "./hero";
import { Sources } from "./sources";
import { TravelNotes } from "./travel-notes";

const tones = {
  terracotta: "bg-terracotta text-ivory",
  olive: "bg-olive text-ivory",
  sand: "bg-sand text-charcoal",
  charcoal: "bg-charcoal text-ivory",
};

function Paragraphs({ text }: { text: string[] }) {
  return text.map((paragraph) => (
    <p key={paragraph} className="mt-5 max-w-prose leading-8">
      {paragraph}
    </p>
  ));
}

export function PlacePage({
  country,
  place,
}: {
  country: Country;
  place: Place;
}) {
  const index = country.places.indexOf(place);
  const next = country.places[(index + 1) % country.places.length];
  // Neighboring places mirror each other so the pages do not feel identical.
  const flipped = index % 2 === 1;
  const [mainPhoto, detailPhoto] = place.designPhotos;
  const { width, height } = detailPhoto.image;

  return (
    <>
      <Hero
        photo={place.hero}
        title={place.name}
        subtitle={place.tagline}
        detail={`${place.city}, ${country.name}. ${place.date}.`}
        layout={place.heroLayout}
      />

      <section className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-4xl sm:text-5xl">The background</h2>
          <p className="mt-6 max-w-prose text-xl leading-9">
            {place.background[0]}
          </p>
          <Paragraphs text={place.background.slice(1)} />
        </div>
        <div className="lg:pt-24">
          <h2 className="text-4xl sm:text-5xl">Who built it, and why</h2>
          <Paragraphs text={place.builders} />
        </div>
      </section>

      <section
        className={`wrap grid gap-10 lg:gap-16 ${flipped ? "lg:grid-cols-[1fr_1.5fr]" : "lg:grid-cols-[1.5fr_1fr]"}`}
      >
        <Figure
          photo={mainPhoto}
          ratio="aspect-[4/3]"
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          className={flipped ? "lg:order-2" : ""}
        />
        <div>
          <h2 className="text-4xl sm:text-5xl">Design and construction</h2>
          <Paragraphs text={place.design} />
          <Figure
            photo={detailPhoto}
            ratio={height > width ? "aspect-[3/4]" : "aspect-[4/3]"}
            className="mt-10"
          />
        </div>
      </section>

      <section className={`mt-20 sm:mt-28 ${tones[place.tone]}`}>
        <div className="wrap grid gap-14 py-20 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-4xl sm:text-5xl">Its place in the world</h2>
            {place.role.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-6 font-serif text-2xl leading-snug font-semibold sm:text-3xl"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div>
            <h2 className="text-3xl">Important people</h2>
            <ul className="mt-5 space-y-4 leading-7">
              {place.figures.map((figure) => (
                <li key={figure.name}>
                  <strong className="font-semibold">
                    {figure.href ? (
                      <Link href={figure.href} className="text-link">
                        {figure.name}
                      </Link>
                    ) : (
                      figure.name
                    )}
                  </strong>
                  : {figure.note}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-14 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-4xl sm:text-5xl">How it changed</h2>
          <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-5 leading-7">
            {place.changes.map((change) => (
              <div key={change.what} className="contents">
                <dt className="max-w-32 font-serif text-2xl font-semibold text-terracotta">
                  {change.when}
                </dt>
                <dd className="max-w-prose pt-0.5">{change.what}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <Figure photo={place.remainsPhoto} />
          <h2 className="mt-10 text-4xl sm:text-5xl">What remains today</h2>
          <Paragraphs text={place.remains} />
          <AsideNote aside={place.aside} />
        </div>
      </section>

      <section className="bg-sand">
        <div className="wrap py-16 sm:py-20">
          <TravelNotes travel={place.travel} />
        </div>
      </section>

      <Sources sources={place.sources} />

      <Link
        href={`${country.href}/${next.slug}`}
        className="group block bg-charcoal text-ivory"
      >
        <div className="wrap py-16">
          <p>Next: {next.city}</p>
          <p className="mt-2 font-serif text-4xl font-semibold underline-offset-8 group-hover:underline sm:text-6xl">
            {next.name}
          </p>
        </div>
      </Link>
    </>
  );
}
