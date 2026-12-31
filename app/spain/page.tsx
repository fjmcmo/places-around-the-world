import type { Metadata } from "next";
import Link from "next/link";
import { Figure } from "../components/figure";
import { Hero } from "../components/hero";
import { PlaceLink } from "../components/place-link";
import { Sources } from "../components/sources";
import { Timeline } from "../components/timeline";
import { photos } from "../content/photos";
import { spain } from "../content/spain";
import { alAndalus, periods } from "../content/spain/al-andalus";
import { sources } from "../content/spain/sources";

export const metadata: Metadata = {
  title: "Spain",
  description:
    "Spain, where Europe and the Islamic world meet: the history, places and people of al-Andalus, and the story of Valencia.",
};

const civilizations = [
  {
    name: "Phoenicians and Iberians",
    note: "Traders from the eastern Mediterranean founded Cádiz and dealt with the peoples already living here.",
  },
  {
    name: "Romans",
    note: "Six centuries of rule left roads, aqueducts, cities, Christianity and the roots of the Spanish language.",
  },
  {
    name: "Visigoths",
    note: "A Germanic kingdom governed from Toledo until 711.",
  },
  {
    name: "Muslim al-Andalus",
    note: "Arabs, Berbers and local converts built a society that lasted, in some form, for almost 800 years.",
  },
  {
    name: "Christian kingdoms",
    note: "Castile, Aragon and their neighbors expanded south, and absorbed much of what they found.",
  },
];

function findPlace(slug: string) {
  const place = spain.places.find((candidate) => candidate.slug === slug);
  if (!place) throw new Error(`Unknown place: ${slug}`);
  return place;
}

export default function SpainPage() {
  return (
    <>
      <Hero
        photo={photos.cordobaRiver}
        title="Spain — Where Europe and the Islamic World Meet"
        subtitle="A cathedral inside a mosque, above a Roman bridge. In Córdoba, three civilizations share one view."
      />

      <section className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <h2 className="text-4xl sm:text-6xl">
            A country built in layers
          </h2>
          <p className="mt-8 max-w-prose text-xl leading-9">
            For most of the Middle Ages, much of what is now Spain was part of
            the Islamic world. Arabic was spoken in its markets, and its largest
            city, Córdoba, was one of the greatest in Europe.
          </p>
          <p className="mt-5 max-w-prose leading-8">
            That past is not a detour from Spanish history. It is in the
            language, the food, the fields and the buildings. Each people who
            ruled here reused what the last one left, which is why a single wall
            can hold Roman stone, Islamic brick and a Christian bell.
          </p>
        </div>
        <dl className="self-end">
          {civilizations.map((civilization) => (
            <div key={civilization.name} className="mb-6 last:mb-0">
              <dt className="font-serif text-2xl font-semibold text-terracotta">
                {civilization.name}
              </dt>
              <dd className="mt-1 max-w-prose leading-7">
                {civilization.note}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="al-andalus" className="bg-charcoal py-20 text-ivory sm:py-28">
        <div className="wrap">
          <h2 className="text-5xl sm:text-7xl">Al-Andalus, 711 to 1492</h2>
          <p className="mt-6 mb-14 max-w-prose text-lg leading-8">
            Al-Andalus was the name for the parts of Iberia under Muslim rule.
            Its borders and rulers changed constantly. Open each date to see
            what happened, who mattered and what was different afterward.
          </p>
          <Timeline events={alAndalus} periods={periods} />
        </div>
      </section>

      <section id="places" className="wrap py-20 sm:py-28">
        <h2 className="text-5xl sm:text-7xl">Places to stand in the story</h2>

        <h3 className="mt-16 text-4xl text-terracotta">Córdoba</h3>
        <p className="mt-3 max-w-prose leading-8">
          The capital of the emirs and caliphs, and for a time the largest city
          in western Europe.
        </p>
        <div className="mt-8 grid items-end gap-x-10 gap-y-12 lg:grid-cols-[1.7fr_1fr]">
          <PlaceLink
            country={spain}
            place={findPlace("mezquita")}
            ratio="aspect-[16/10]"
            sizes="(min-width: 1024px) 62vw, 100vw"
          />
          <PlaceLink
            country={spain}
            place={findPlace("medina-azahara")}
            photo={photos.medinaDecor}
            ratio="aspect-[4/5]"
          />
        </div>

        <h3 className="mt-24 text-4xl text-terracotta">Granada</h3>
        <p className="mt-3 max-w-prose leading-8">
          The last Muslim capital in Spain, set between two hills and the snow
          of the Sierra Nevada.
        </p>
        <PlaceLink
            country={spain}
          place={findPlace("alhambra")}
          ratio="aspect-[4/3] sm:aspect-[21/9]"
          sizes="100vw"
          className="mt-8"
        />
        <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2">
          <PlaceLink country={spain} place={findPlace("generalife")} ratio="aspect-[4/5]" />
          <PlaceLink
            country={spain}
            place={findPlace("albaicin")}
            ratio="aspect-[4/3]"
            className="md:mt-32"
          />
        </div>

        <h3 className="mt-24 text-4xl text-terracotta">Seville</h3>
        <p className="mt-3 max-w-prose leading-8">
          The Almohad capital in Spain, and later the gateway to the Americas.
        </p>
        <div className="mt-8 grid items-start gap-x-10 gap-y-12 lg:grid-cols-[1fr_1.7fr]">
          <PlaceLink
            country={spain}
            place={findPlace("giralda")}
            photo={photos.giralda}
            ratio="aspect-[3/4]"
          />
          <PlaceLink
            country={spain}
            place={findPlace("real-alcazar")}
            photo={photos.doncellas}
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="lg:mt-24"
          />
        </div>
      </section>

      <section className="bg-sand">
        <div className="grid items-center lg:grid-cols-2">
          <Figure photo={photos.tiles} ratio="aspect-square" />
          <div className="px-[clamp(1.25rem,6vw,6rem)] py-16">
            <h2 className="text-4xl sm:text-6xl">
              How to read an Islamic building
            </h2>
            <p className="mt-6 max-w-prose text-lg leading-8">
              Arches that curve too far, patterns that never end, poems on the
              walls and rivers led uphill.
            </p>
            <Link
              href="/spain/architecture"
              className="text-link mt-8 inline-block text-lg text-terracotta"
            >
              Explore the architecture
            </Link>
          </div>
        </div>
        <div className="grid items-center lg:grid-cols-2">
          <Figure
            photo={photos.bayad}
            ratio="aspect-square"
            className="lg:order-2"
          />
          <div className="px-[clamp(1.25rem,6vw,6rem)] py-16">
            <h2 className="text-4xl sm:text-6xl">
              Lute players, surgeons and book collectors
            </h2>
            <p className="mt-6 max-w-prose text-lg leading-8">
              What people ate, studied, sang and argued about, and six lives
              that shaped al-Andalus.
            </p>
            <Link
              href="/spain/culture"
              className="text-link mt-8 inline-block text-lg text-terracotta"
            >
              Meet the people
            </Link>
          </div>
        </div>
      </section>

      <section id="mestalla" className="wrap py-20 sm:py-28">
        <Figure
          photo={photos.valenciaDawn}
          ratio="aspect-[4/3] sm:aspect-[21/9]"
          sizes="100vw"
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-20">
          <h2 className="text-5xl sm:text-7xl">The Story of Valencia</h2>
          <div>
            <p className="max-w-prose text-lg leading-8">
              Founded by Roman veterans, planted by Muslim farmers, taken by El
              Cid and enriched by silk. Valencia has its own language, its own
              rice and, for a little longer, the old Mestalla.
            </p>
            <Link
              href="/spain/valencia"
              className="text-link mt-6 inline-block text-lg text-terracotta"
            >
              Read Valencia&rsquo;s story
            </Link>
          </div>
        </div>
      </section>

      <Sources
        sources={[
          sources.wikiAndalus,
          sources.metUmayyad,
          sources.metAlmohad,
          sources.metNasrid,
          sources.unescoCordoba,
          sources.unescoGranada,
          sources.unescoSeville,
          sources.boabdil,
        ]}
      />
    </>
  );
}
