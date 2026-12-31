import type { Destination } from "../content/types";
import { Exhibit } from "./exhibit";
import { Mosaic } from "./mosaic";
import { Opening } from "./opening";
import { PhotoLink } from "./photo-link";
import { Sources } from "./sources";

type Next = Pick<Destination, "name" | "slug" | "hero">;

export function GalleryPage({
  page,
  next,
  ordered,
}: {
  page: Destination;
  next: Next;
  ordered?: boolean;
}) {
  return (
    <>
      <Exhibit scenes={[page.hero, ...page.scenes]}>
        <Opening scene={page.hero} title={page.name} line={page.line} />
        <p className="px-5 py-12 text-center text-muted sm:py-20">
          Choose any photo for its story.
        </p>
        <Mosaic scenes={page.scenes} ordered={ordered} />
      </Exhibit>
      <Sources sources={page.sources} />
      <PhotoLink
        href={`/spain/${next.slug}`}
        name={next.name}
        photo={next.hero.photo}
        className="h-[70svh]"
      />
    </>
  );
}
