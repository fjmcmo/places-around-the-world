import { photos } from "./photos";
import { spain } from "./spain";
import { places } from "./spain/places";
import { mestallaWhy } from "./spain/valencia";
import type { Scene } from "./types";

// Borrows a photo story from a destination page and links back to it.
function from(slug: string, id: string): Scene {
  const city = spain.destinations.find((candidate) => candidate.slug === slug);
  const scene = city?.scenes.find((candidate) => candidate.id === id);
  if (!city || !scene) throw new Error(`Unknown scene: ${slug}/${id}`);
  return {
    ...scene,
    more: undefined,
    link: { label: `See ${city.name}`, href: `${spain.href}/${slug}` },
  };
}

export const homeHero: Scene = {
  id: "lagoon",
  photo: photos.albuferaSunset,
  title: "The little sea",
  place: "Albufera, Valencia",
  text: [
    "Every evening the sky falls into this lagoon just south of Valencia. Its name comes from the Arabic for “the little sea”.",
    "Rice fields ring the water, and this is the landscape that gave the world paella. Boatmen will take you out to do nothing but watch the light go.",
  ],
  link: { label: "See Valencia", href: "/spain/valencia" },
};

export const wanderings: Scene[] = [
  from("seville", "flamenco"),
  from("cordoba", "flower-lane"),
  from("valencia", "arts-and-sciences"),
  from("granada", "honeycomb"),
  from("granada", "darro"),
  from("cordoba", "roman-bridge"),
  from("valencia", "fallas"),
  from("granada", "bathhouse"),
  from("seville", "feria"),
  from("granada", "sierra-nevada"),
  from("cordoba", "patio"),
  from("valencia", "food"),
  from("seville", "triana"),
  from("seville", "canal"),
  from("cordoba", "gold-script"),
  from("valencia", "el-carmen"),
];

const why = (slug: string) => {
  const place = places.find((candidate) => candidate.slug === slug);
  if (!place) throw new Error(`Unknown place: ${slug}`);
  return { name: place.name, why: place.travel.why };
};

// The landmarks on the wish list, each with the reason it is there.
export const wishList: { scene: Scene; name: string; why: string }[] = [
  { scene: from("cordoba", "mezquita"), ...why("mezquita") },
  { scene: from("granada", "alhambra"), ...why("alhambra") },
  { scene: from("seville", "giralda"), ...why("giralda") },
  {
    scene: from("valencia", "mestalla"),
    name: "Mestalla Stadium",
    why: mestallaWhy,
  },
  { scene: from("cordoba", "medina-azahara"), ...why("medina-azahara") },
  { scene: from("granada", "generalife"), ...why("generalife") },
  { scene: from("seville", "real-alcazar"), ...why("real-alcazar") },
  { scene: from("granada", "albaicin"), ...why("albaicin") },
];
