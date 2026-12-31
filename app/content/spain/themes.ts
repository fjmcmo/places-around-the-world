import { photos } from "../photos";
import { eventScene, personScene, storyScene } from "../scenes";
import type { Destination } from "../types";
import { alAndalus } from "./al-andalus";
import { architecture } from "./architecture";
import { cordoba } from "./cordoba";
import { culture, people } from "./culture";
import { granada } from "./granada";
import { seville } from "./seville";
import { sources } from "./sources";

function pick({ scenes, name, slug }: Destination, id: string) {
  const scene = scenes.find((candidate) => candidate.id === id);
  if (!scene) throw new Error(`Unknown scene: ${id}`);
  return {
    ...scene,
    more: undefined,
    link: { label: `More of ${name}`, href: `/spain/${slug}` },
  };
}

const [arches, patterns, script, courtyards, water, irrigation, materials] =
  architecture.map((story) => storyScene(story));
const [food, science, medicine, religion, books, music, trade, art] =
  culture.map((story) => storyScene(story));
const [exile, caliph, scholar, poet, philosopher, sultan] =
  people.map(personScene);

export const history: Destination = {
  slug: "history",
  name: "Al-Andalus",
  line: "Nearly eight centuries of Muslim Spain, in order.",
  hero: {
    id: "one-hill",
    photo: photos.medinaView,
    title: "What was left behind",
    place: "The ruins of Medina Azahara",
    text: [
      "From 711 to 1492, part or most of Spain was under Muslim rule. Its people called it al-Andalus, and it had emirs, caliphs, rival kings and, at the end, a single sultan in Granada.",
      "It was never one story. These pictures follow it from the first crossing to the last surrender.",
    ],
  },
  scenes: alAndalus.map((event) => eventScene(event)),
  sources: [
    sources.wikiAndalus,
    sources.metUmayyad,
    sources.metAlmohad,
    sources.metNasrid,
    sources.unescoCordoba,
    sources.unescoGranada,
    sources.unescoSeville,
    sources.boabdil,
  ],
};

export const details: Destination = {
  slug: "architecture",
  name: "Architecture",
  line: "Arches, water, light and very patient hands.",
  hero: {
    id: "one-idea",
    photo: photos.alcazarA,
    title: "Rooms that open like boxes",
    place: "Real Alcázar, Seville",
    text: [
      "Stand in one doorway and look through to the next, and the next. Builders in al-Andalus loved to frame a view, then hide a better one behind it.",
      "The materials were often humble: brick, plaster, wood and glazed clay. The luxury was in the time people spent on them.",
    ],
  },
  scenes: [
    arches,
    script,
    materials,
    pick(cordoba, "tree-of-stone"),
    water,
    patterns,
    pick(seville, "sebka"),
    courtyards,
    pick(granada, "ambassadors"),
    pick(granada, "zafra-house"),
    pick(seville, "plaster-courtyard"),
    irrigation,
    pick(granada, "bathhouse"),
    pick(seville, "pilatos"),
    pick(cordoba, "choir"),
  ],
  sources: [
    sources.metUmayyad,
    sources.metAlmohad,
    sources.metNasrid,
    sources.unescoCordoba,
    sources.unescoGranada,
    sources.unescoSeville,
  ],
};

export const life: Destination = {
  slug: "culture",
  name: "People and culture",
  line: "Poets, surgeons, singers, merchants and a sultan in tears.",
  hero: {
    id: "night-music",
    photo: music.photo,
    title: music.title,
    place: music.place,
    text: music.text,
    aside: music.aside,
  },
  scenes: [
    exile,
    food,
    medicine,
    caliph,
    philosopher,
    trade,
    art,
    poet,
    books,
    scholar,
    {
      id: "silk",
      photo: photos.textile,
      title: "A kingdom that wore its poetry",
      place: "Silk from Nasrid Granada",
      text: [
        "Granada's weavers were famous far beyond its borders. Bands of script run across this silk just as they run across the walls of the Alhambra.",
        "Christian nobles bought cloth like this even while their armies were at war with the people who made it.",
      ],
    },
    religion,
    sultan,
    science,
    pick(granada, "painted-kings"),
    pick(seville, "flamenco"),
  ],
  sources: [
    sources.averroes,
    sources.ibnHazm,
    sources.boabdil,
    sources.wikiHakam,
    sources.wikiAndalus,
    sources.metUmayyad,
    sources.metNasrid,
  ],
};
