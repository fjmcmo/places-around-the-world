import type { Story } from "../content/types";
import { AsideNote } from "./aside-note";
import { Figure } from "./figure";

// Rows alternate sides and proportions and follow the shape of the photo.
// Every fourth landscape photo runs the full width to break the rhythm.
export function StoryRow({ story, index }: { story: Story; index: number }) {
  const flipped = index % 2 === 1;
  const { width, height } = story.photo.image;
  const portrait = height > width;

  if (index % 4 === 2 && !portrait) {
    return (
      <section id={story.id}>
        <Figure
          photo={story.photo}
          caption={story.caption}
          ratio="aspect-[3/2] sm:aspect-[2/1]"
          sizes="(min-width: 1280px) 1184px, 100vw"
        />
        <div className="mt-8 grid gap-x-16 lg:grid-cols-[1fr_1.5fr]">
          <h3 className="text-4xl sm:text-6xl">{story.title}</h3>
          <div>
            {story.text.map((paragraph) => (
              <p key={paragraph} className="mt-5 max-w-prose leading-8 lg:first:mt-2">
                {paragraph}
              </p>
            ))}
            {story.aside && <AsideNote aside={story.aside} />}
          </div>
        </div>
      </section>
    );
  }

  const columns = portrait
    ? flipped
      ? "lg:grid-cols-[1.3fr_1fr]"
      : "lg:grid-cols-[1fr_1.3fr]"
    : flipped
      ? "lg:grid-cols-[1fr_1.5fr]"
      : "lg:grid-cols-[1.5fr_1fr]";

  return (
    <section
      id={story.id}
      className={`grid items-center gap-8 lg:gap-16 ${columns}`}
    >
      <Figure
        photo={story.photo}
        caption={story.caption}
        ratio={portrait ? "aspect-[4/5]" : "aspect-[3/2]"}
        sizes="(min-width: 1024px) 60vw, 100vw"
        className={flipped ? "lg:order-2" : ""}
      />
      <div>
        <h3 className="text-4xl sm:text-5xl">{story.title}</h3>
        {story.text.map((paragraph) => (
          <p key={paragraph} className="mt-5 max-w-prose leading-8">
            {paragraph}
          </p>
        ))}
        {story.aside && <AsideNote aside={story.aside} />}
      </div>
    </section>
  );
}
