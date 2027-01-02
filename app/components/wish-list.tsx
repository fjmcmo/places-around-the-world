import Image from "next/image";
import type { Scene } from "../content/types";
import { SceneLink } from "./exhibit";

// A strip of landmarks that scrolls sideways.
export function WishList({
  items,
}: {
  items: { scene: Scene; name: string; why: string }[];
}) {
  return (
    <section className="pt-24 sm:pt-40">
      <h2 className="px-5 text-4xl sm:px-8 sm:text-6xl">On my list</h2>
      <ul
        tabIndex={0}
        aria-label="Landmarks on my list"
        className="mt-8 flex snap-x snap-proximity gap-2 overflow-x-auto scroll-px-5 px-5 pb-6 sm:mt-12 sm:scroll-px-8 sm:gap-5 sm:px-8"
      >
        {items.map(({ scene, name, why }, index) => {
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
  );
}
