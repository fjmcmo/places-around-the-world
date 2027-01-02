import type { Metadata } from "next";
import { Exhibit } from "../components/exhibit";
import { Mosaic } from "../components/mosaic";
import { Opening } from "../components/opening";
import { PhotoLink } from "../components/photo-link";
import { WishList } from "../components/wish-list";
import { photos } from "../content/photos";
import { spain } from "../content/spain";
import { wanderings, wishList } from "../content/spain/highlights";
import type { Scene } from "../content/types";

const line = "Four cities, eight centuries of al-Andalus, one long evening.";

export const metadata: Metadata = { title: spain.name, description: line };

const opening: Scene = {
  id: "last-kingdom",
  photo: photos.sierraNevada,
  title: "Where the south begins",
  place: "Granada and the Sierra Nevada",
  text: [
    "Snow, a red palace, white houses and a dry plain, all in one glance. For nearly eight centuries, part or most of this country was ruled by Muslims, and in the south you can still see it, eat it and hear it.",
    "The word Andalusia is itself a memory of al-Andalus.",
  ],
  link: { label: "See Granada", href: "/spain/granada" },
};

const [cordoba, granada, seville, valencia] = spain.destinations;
const [history, architecture, culture] = spain.themes;
const half = "(min-width: 768px) 60vw, 100vw";

const scenes = [
  opening,
  ...wishList.map(({ scene }) => scene),
  ...wanderings,
];

export default function SpainPage() {
  return (
    <Exhibit scenes={scenes}>
      <Opening scene={opening} title={spain.name} line={line} />

      <h2 className="sr-only">Cities</h2>
      <div className="grid gap-2 pt-2 sm:gap-5 sm:pt-5 md:grid-cols-12">
        <PhotoLink
          href={`/spain/${cordoba.slug}`}
          name={cordoba.name}
          photo={photos.mezquitaMaqsura}
          sizes={half}
          className="aspect-4/5 md:col-span-5 md:aspect-auto"
        />
        <PhotoLink
          href={`/spain/${granada.slug}`}
          name={granada.name}
          photo={photos.partal}
          sizes={half}
          className="aspect-4/3 md:col-span-7"
        />
        <PhotoLink
          href={`/spain/${seville.slug}`}
          name={seville.name}
          photo={photos.trianaC}
          className="aspect-4/3 md:col-span-12 md:aspect-21/9"
        />
        <PhotoLink
          href={`/spain/${valencia.slug}`}
          name={valencia.name}
          photo={photos.market}
          className="aspect-4/3 md:col-span-9 md:col-start-4 md:aspect-16/9"
        />
      </div>

      <WishList items={wishList} />

      <section className="pt-20 sm:pt-32">
        <h2 className="px-5 text-center text-4xl sm:text-6xl">Wander</h2>
        <p className="mt-4 px-5 pb-10 text-center text-muted sm:pb-16">
          Choose any photo for its story.
        </p>
        <Mosaic scenes={wanderings} />
      </section>

      <h2 className="px-5 pt-24 pb-10 text-center text-4xl sm:pt-36 sm:pb-16 sm:text-6xl">
        Look closer
      </h2>
      <div className="grid gap-2 px-2 pb-24 sm:gap-5 sm:px-5 sm:pb-36 md:grid-cols-[1.5fr_1fr]">
        <PhotoLink
          href={history.href}
          name={history.name}
          photo={photos.pradilla}
          sizes={half}
          className="aspect-4/3 md:aspect-auto"
        />
        <PhotoLink
          href={architecture.href}
          name={architecture.name}
          photo={photos.alcazarCeiling}
          sizes={half}
          className="aspect-3/4"
        />
        <PhotoLink
          href={culture.href}
          name={culture.name}
          photo={photos.bayad}
          className="aspect-4/3 md:col-span-2 md:aspect-21/9"
        />
      </div>
    </Exhibit>
  );
}
