import type { Metadata } from "next";
import { Hero } from "../../components/hero";
import { Sources } from "../../components/sources";
import { StoryRow } from "../../components/story-row";
import { photos } from "../../content/photos";
import { architecture } from "../../content/spain/architecture";
import { sources } from "../../content/spain/sources";

export const metadata: Metadata = {
  title: "Islamic architecture in Spain",
  description:
    "Horseshoe arches, geometry, calligraphy, courtyards, water and materials in the buildings of al-Andalus.",
};

export default function ArchitecturePage() {
  return (
    <>
      <Hero
        photo={photos.lions}
        title="Islamic Architecture in Spain"
        subtitle="Seven things to look for, from the shape of an arch to the water under the floor."
        layout="tall"
      />
      <div className="wrap space-y-24 py-20 sm:space-y-36 sm:py-28">
        {architecture.map((story, index) => (
          <StoryRow key={story.id} story={story} index={index} />
        ))}
      </div>
      <Sources
        sources={[
          sources.metUmayyad,
          sources.metAlmohad,
          sources.metNasrid,
          sources.unescoCordoba,
          sources.unescoGranada,
          sources.unescoSeville,
        ]}
      />
    </>
  );
}
