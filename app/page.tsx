import Image from "next/image";
import { Exhibit, SceneLink } from "./components/exhibit";
import { Mosaic } from "./components/mosaic";
import { Opening } from "./components/opening";
import { PhotoLink } from "./components/photo-link";
import { homeHero, wanderings, wishList } from "./content/home";
import { photos } from "./content/photos";

const scenes = [
  homeHero,
  ...wishList.map(({ scene }) => scene),
  ...wanderings,
];
const half = "(min-width: 768px) 55vw, 100vw";

export default function Home() {
  return (
    <Exhibit scenes={scenes}>
      <Opening
        scene={homeHero}
        title="Places Around the World"
        line="A picture journal of the places I want to see."
      />

      <h2 className="px-5 pt-20 pb-10 text-center text-4xl sm:pt-32 sm:pb-16 sm:text-6xl">
        First, Spain
      </h2>
      <div className="grid gap-2 px-2 sm:gap-5 sm:px-5 md:grid-cols-12">
        <PhotoLink
          href="/spain/cordoba"
          name="Córdoba"
          photo={photos.mezquitaCourt}
          sizes={half}
          className="aspect-4/3 md:col-span-7 md:aspect-3/2"
        />
        <PhotoLink
          href="/spain/granada"
          name="Granada"
          photo={photos.casaZafra}
          sizes={half}
          className="aspect-4/5 md:col-span-5 md:row-span-2 md:aspect-auto"
        />
        <PhotoLink
          href="/spain/valencia"
          name="Valencia"
          photo={photos.fisher}
          sizes={half}
          className="aspect-4/3 md:col-span-5 md:col-start-3 md:aspect-4/3"
        />
        <PhotoLink
          href="/spain/seville"
          name="Seville"
          photo={photos.plazaEspana}
          className="aspect-4/3 md:col-span-12 md:aspect-21/9"
        />
      </div>

      <section className="pt-24 sm:pt-40">
        <h2 className="px-5 text-4xl sm:px-8 sm:text-6xl">On my list</h2>
        <ul
          tabIndex={0}
          aria-label="Landmarks on my list"
          className="mt-8 flex snap-x snap-proximity gap-2 overflow-x-auto scroll-px-5 px-5 pb-6 sm:mt-12 sm:scroll-px-8 sm:gap-5 sm:px-8"
        >
          {wishList.map(({ scene, name, why }, index) => {
            const { width, height } = scene.photo.image;
            return (
              <li key={scene.id} className="w-min shrink-0 snap-start">
                <SceneLink id={scene.id} className="group block">
                  <span
                    className="relative block h-[52svh] max-w-[85vw] overflow-clip sm:h-[64svh]"
                    style={{
                      aspectRatio: index % 3 === 1 ? 0.8 : width / height,
                    }}
                  >
                    <Image
                      src={scene.photo.image}
                      alt={scene.photo.alt}
                      fill
                      sizes="(min-width: 640px) 60vw, 85vw"
                      placeholder="blur"
                      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="mt-4 block font-serif text-2xl leading-tight font-semibold">
                    {name}
                  </span>
                  <span className="mt-1 block max-w-sm text-sm leading-6 text-muted">
                    {why}
                  </span>
                </SceneLink>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="pt-20 pb-24 sm:pt-32 sm:pb-40">
        <h2 className="px-5 text-center text-4xl sm:text-6xl">Wander</h2>
        <p className="mt-4 px-5 pb-10 text-center text-muted sm:pb-16">
          Choose any photo for its story.
        </p>
        <Mosaic scenes={wanderings} />
      </section>
    </Exhibit>
  );
}
