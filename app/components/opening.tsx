import Image from "next/image";
import type { Scene } from "../content/types";
import { SceneLink } from "./exhibit";

// The photo that opens a page. Like every other photo, it has a story.
export function Opening({
  scene,
  title,
  line,
}: {
  scene: Scene;
  title: string;
  line: string;
}) {
  return (
    <div className="relative h-[calc(100svh-3.5rem)] min-h-96 overflow-clip bg-charcoal text-ivory">
      <SceneLink id={scene.id} className="absolute inset-0">
        <Image
          src={scene.photo.image}
          alt={scene.photo.alt}
          fill
          sizes="100vw"
          placeholder="blur"
          preload
          className="drift object-cover"
        />
      </SceneLink>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-charcoal/85 via-charcoal/40 to-transparent px-[clamp(1.25rem,4vw,3.5rem)] pt-48 pb-10 sm:pb-14">
        <h1 className="max-w-5xl text-6xl sm:text-8xl lg:text-9xl">{title}</h1>
        <p className="mt-4 max-w-xl text-lg leading-7">{line}</p>
      </div>
    </div>
  );
}
