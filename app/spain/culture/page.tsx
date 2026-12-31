import type { Metadata } from "next";
import Link from "next/link";
import { AsideNote } from "../../components/aside-note";
import { Figure } from "../../components/figure";
import { Hero } from "../../components/hero";
import { Sources } from "../../components/sources";
import { StoryRow } from "../../components/story-row";
import { photos } from "../../content/photos";
import { culture, people } from "../../content/spain/culture";
import { sources } from "../../content/spain/sources";

export const metadata: Metadata = {
  title: "Culture and people of al-Andalus",
  description:
    "Everyday life in al-Andalus, from food and music to science and trade, and six people who shaped it.",
};

export default function CulturePage() {
  return (
    <>
      <Hero
        photo={photos.rahmanIii}
        title="Everyday Life in Al-Andalus"
        subtitle="Beyond the palaces: what people grew, studied, sang, traded and believed."
        detail="Painting by Dionís Baixeras, 1885"
      />

      <div className="wrap space-y-24 py-20 sm:space-y-36 sm:py-28">
        {culture.map((story, index) => (
          <StoryRow key={story.id} story={story} index={index} />
        ))}
      </div>

      <section id="people" className="bg-charcoal py-20 text-ivory sm:py-28">
        <div className="wrap">
          <h2 className="text-5xl sm:text-7xl">Six lives</h2>
          <div className="mt-16 space-y-20">
            {people.map((person) => (
              <article
                key={person.id}
                id={person.id}
                className="grid gap-8 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-14"
              >
                <Figure
                  photo={person.photo}
                  caption={person.caption}
                  ratio="aspect-[4/5]"
                  sizes="(min-width: 768px) 18rem, 100vw"
                />
                <div>
                  <h3 className="text-4xl sm:text-5xl">{person.name}</h3>
                  <p className="mt-2 text-stone">{person.dates}</p>
                  <p className="mt-5 font-serif text-2xl font-semibold">
                    {person.role}
                  </p>
                  <p className="mt-4 max-w-prose leading-8">
                    {person.biography}
                  </p>
                  <p className="mt-4 max-w-prose leading-8">
                    {person.significance}
                  </p>
                  <p className="mt-4">
                    Connected places:{" "}
                    {person.places.map((place, index) => (
                      <span key={place.href}>
                        {index > 0 && ", "}
                        <Link href={place.href} className="text-link">
                          {place.name}
                        </Link>
                      </span>
                    ))}
                  </p>
                  {person.aside && (
                    <div className="max-w-prose">
                      <AsideNote aside={person.aside} />
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Sources
        sources={[
          sources.averroes,
          sources.ibnHazm,
          sources.boabdil,
          sources.wikiHakam,
          sources.wikiAndalus,
          sources.metUmayyad,
          sources.metNasrid,
        ]}
      />
    </>
  );
}
