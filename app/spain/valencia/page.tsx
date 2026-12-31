import type { Metadata } from "next";
import { Figure } from "../../components/figure";
import { Hero } from "../../components/hero";
import { Sources } from "../../components/sources";
import { StoryRow } from "../../components/story-row";
import { Timeline } from "../../components/timeline";
import { TravelNotes } from "../../components/travel-notes";
import { photos } from "../../content/photos";
import { sources } from "../../content/spain/sources";
import {
  club,
  valenciaStories,
  valenciaTimeline,
  valenciaTravel,
} from "../../content/spain/valencia";

export const metadata: Metadata = {
  title: "The Story of Valencia",
  description:
    "Valencia from its Roman foundation to today: Balansiya, El Cid, the Silk Exchange, the Turia, paella, Fallas and Valencia CF.",
};

const fallas = valenciaStories.find(({ id }) => id === "fallas");
const stories = valenciaStories.filter((story) => story !== fallas);

function Paragraphs({ text }: { text: string[] }) {
  return text.map((paragraph) => (
    <p key={paragraph} className="mt-5 max-w-prose leading-8">
      {paragraph}
    </p>
  ));
}

export default function ValenciaPage() {
  return (
    <>
      <Hero
        photo={photos.valenciaDawn}
        title="The Story of Valencia"
        subtitle="Two thousand years between a river, a garden and the sea."
      />

      <section id="history" className="wrap py-20 sm:py-28">
        <h2 className="text-5xl sm:text-7xl">From Valentia to València</h2>
        <p className="mt-6 mb-14 max-w-prose text-lg leading-8">
          The city has changed rulers, religions and languages, and once even
          moved its river. Open a period to see how.
        </p>
        <Timeline events={valenciaTimeline} />
      </section>

      <div className="wrap space-y-24 pb-20 sm:space-y-36 sm:pb-28">
        {stories.map((story, index) => (
          <StoryRow key={story.id} story={story} index={index} />
        ))}
      </div>

      {fallas && (
        <section id="fallas" className="bg-charcoal text-ivory">
          <div className="grid lg:grid-cols-3">
            {[photos.falleras, photos.falla, photos.crema].map((photo) => (
              <Figure
                key={photo.source}
                photo={photo}
                ratio="aspect-[4/3] lg:aspect-[3/4]"
                sizes="(min-width: 1024px) 33vw, 100vw"
              />
            ))}
          </div>
          <div className="wrap grid gap-8 py-16 sm:py-20 lg:grid-cols-2 lg:gap-20">
            <h2 className="text-4xl sm:text-6xl">{fallas.title}</h2>
            <div>
              {fallas.text.map((paragraph) => (
                <p key={paragraph} className="mb-5 max-w-prose leading-8">
                  {paragraph}
                </p>
              ))}
              {fallas.aside && (
                <p className="max-w-prose leading-8 text-stone">
                  <strong>{fallas.aside.kind}: </strong>
                  {fallas.aside.text}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      <section id="valencia-cf">
        <Hero
          photo={photos.mestalla}
          title="Valencia CF"
          subtitle="A club named for its city, in a stadium named for an irrigation channel."
          heading="h2"
        />
        <div className="wrap py-20 sm:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h3 className="text-4xl sm:text-5xl">The club</h3>
              <Paragraphs text={club.history} />
            </div>
            <div className="lg:pt-24">
              <h3 className="text-4xl sm:text-5xl">Mestalla</h3>
              <Paragraphs text={club.stadium} />
              <Figure photo={photos.mestallaExt} className="mt-8" />
            </div>
          </div>

          <div className="mt-20 grid items-center gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <Figure
              photo={photos.kempes}
              caption="A tribute to Mario Kempes, in Valencia's red and yellow."
              ratio="aspect-[4/5]"
            />
            <div>
              <h3 className="text-4xl sm:text-5xl">Players to know</h3>
              <ul className="mt-6 space-y-4 leading-7">
                {club.players.map((player) => (
                  <li key={player.name} className="max-w-prose">
                    <strong className="font-semibold">{player.name}</strong>:{" "}
                    {player.note}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h3 className="text-4xl sm:text-5xl">The supporters</h3>
              <Paragraphs text={club.supporters} />
            </div>
            <div>
              <h3 className="text-4xl sm:text-5xl">The club and the city</h3>
              <Paragraphs text={club.city} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand">
        <div className="wrap py-16 sm:py-20">
          <TravelNotes
            travel={{
              ...valenciaTravel.city,
              goodToKnow: [
                ...valenciaTravel.city.goodToKnow,
                ...valenciaTravel.mestalla.goodToKnow,
              ],
            }}
          />
        </div>
      </section>

      <Sources
        sources={[
          sources.valenciaHistory,
          sources.wikiValencia,
          sources.unescoLonja,
          sources.unescoWater,
          sources.unescoFallas,
          sources.flood2024,
          sources.valenciaCf,
          sources.wikiValenciaCf,
          sources.newMestalla,
        ]}
      />
    </>
  );
}
