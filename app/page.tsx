import Link from "next/link";
import { Figure } from "./components/figure";
import { Hero } from "./components/hero";
import { countries } from "./content/countries";
import { discoveries, stories } from "./content/home";
import { photos } from "./content/photos";
import { valenciaTravel } from "./content/spain/valencia";

const destinations = [
  {
    name: "Córdoba",
    note: "The city of the caliphs",
    href: "/spain/mezquita",
    photo: photos.mezquita,
    ratio: "aspect-[4/3] lg:aspect-[16/11]",
    className: "lg:col-span-7",
  },
  {
    name: "Granada",
    note: "The last Muslim kingdom",
    href: "/spain/alhambra",
    photo: photos.lions,
    ratio: "aspect-[4/3] lg:aspect-[4/5]",
    className: "lg:col-span-5 lg:mt-32",
  },
  {
    name: "Seville",
    note: "Minarets, ramps and palaces",
    href: "/spain/real-alcazar",
    photo: photos.alcazarCeiling,
    ratio: "aspect-[4/3] lg:aspect-[4/5]",
    className: "lg:col-span-4",
  },
  {
    name: "Valencia",
    note: "Silk, rice and a river turned park",
    href: "/spain/valencia",
    photo: photos.lonja,
    ratio: "aspect-[4/3] lg:aspect-[16/11]",
    className: "lg:col-span-8 lg:mt-20",
  },
];

const bucketList = [
  ...countries.flatMap((country) =>
    country.places.map((place) => ({
      name: place.name,
      where: `${place.city}, ${country.name}`,
      href: `${country.href}/${place.slug}`,
      travel: place.travel,
    })),
  ),
  {
    name: "Valencia's old town",
    where: "Valencia, Spain",
    href: "/spain/valencia",
    travel: valenciaTravel.city,
  },
  {
    name: "Mestalla Stadium",
    where: "Valencia, Spain",
    href: "/spain/valencia#valencia-cf",
    travel: valenciaTravel.mestalla,
  },
];

export default function Home() {
  const [lead, ...otherDiscoveries] = discoveries;

  return (
    <>
      <Hero
        photo={photos.alhambra}
        title="Places Around the World"
        subtitle="An exploration of places, history, and culture."
      />

      <section className="wrap py-20 sm:py-28">
        <h2 className="text-5xl sm:text-7xl">Four cities in Spain</h2>
        <p className="mt-6 max-w-prose text-lg leading-8">
          The journey starts where Europe and the Islamic world met.{" "}
          <Link href="/spain" className="text-link text-terracotta">
            Begin with the story of Spain
          </Link>
        </p>
        <div className="mt-14 grid gap-x-10 gap-y-14 lg:grid-cols-12">
          {destinations.map((destination) => (
            <Link
              key={destination.name}
              href={destination.href}
              className={`group block ${destination.className}`}
            >
              <div className="overflow-clip">
                <Figure
                  photo={destination.photo}
                  ratio={destination.ratio}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-5 text-4xl underline-offset-4 group-hover:underline sm:text-5xl">
                {destination.name}
              </h3>
              <p className="mt-1">{destination.note}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-olive text-ivory">
        <div className="wrap py-20 sm:py-28">
          <h2 className="text-5xl sm:text-7xl">Historical discoveries</h2>
          <div className="mt-14 grid items-center gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
            <Figure
              photo={lead.photo}
              sizes="(min-width: 1024px) 60vw, 100vw"
            />
            <div>
              <h3 className="text-4xl sm:text-5xl">{lead.title}</h3>
              <p className="mt-5 max-w-prose leading-8">{lead.text}</p>
              <Link href={lead.href} className="text-link mt-5 inline-block">
                {lead.link}
              </Link>
            </div>
          </div>
          <div className="mt-20 grid gap-16 md:grid-cols-2 lg:gap-24">
            {otherDiscoveries.map((discovery) => (
              <div
                key={discovery.href}
                className="grid grid-cols-[7rem_1fr] items-start gap-6 sm:grid-cols-[10rem_1fr]"
              >
                <Figure
                  photo={discovery.photo}
                  ratio="aspect-[3/4]"
                  sizes="10rem"
                />
                <div>
                  <h3 className="text-3xl">{discovery.title}</h3>
                  <p className="mt-3 leading-7">{discovery.text}</p>
                  <Link
                    href={discovery.href}
                    className="text-link mt-4 inline-block"
                  >
                    {discovery.link}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <h2 className="wrap pt-20 pb-14 text-5xl sm:pt-28 sm:text-7xl">
          Stories from everyday life
        </h2>
        {stories.map((story, index) => (
          <div key={story.href} className="grid items-center lg:grid-cols-2">
            <Figure
              photo={story.photo}
              ratio="aspect-[4/3]"
              className={index % 2 === 1 ? "lg:order-2" : ""}
            />
            <div className="px-[clamp(1.25rem,6vw,6rem)] py-14">
              <h3 className="text-4xl sm:text-5xl">{story.title}</h3>
              <p className="mt-5 max-w-prose text-lg leading-8">{story.text}</p>
              <Link
                href={story.href}
                className="text-link mt-6 inline-block text-terracotta"
              >
                {story.link}
              </Link>
            </div>
          </div>
        ))}
      </section>

      <section id="bucket-list" className="wrap py-20 sm:py-28">
        <h2 className="text-5xl sm:text-7xl">My travel bucket list</h2>
        <p className="mt-6 max-w-prose text-lg leading-8">
          The places I most want to see, and why.
        </p>
        <ul className="mt-12">
          {bucketList.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group grid gap-x-10 gap-y-1 py-5 transition-colors hover:text-terracotta md:grid-cols-[1.2fr_1fr] md:items-baseline"
              >
                <span className="font-serif text-3xl font-semibold underline-offset-4 group-hover:underline sm:text-4xl">
                  {item.name}
                </span>
                <span className="leading-7">
                  {item.travel.why}
                  <span className="block text-sm text-muted">
                    {item.where}
                    {item.travel.visited &&
                      `. Visited ${item.travel.visited}`}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
