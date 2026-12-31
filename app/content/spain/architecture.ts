import { photos } from "../photos";
import type { Story } from "../types";

export const architecture: Story[] = [
  {
    id: "horseshoe-arches",
    title: "Horseshoe arches",
    photo: photos.medinaUpper,
    caption: "The Upper Hall at Medina Azahara, where officials once met.",
    text: [
      "A horseshoe arch keeps curving inward past the half circle. It frames a doorway tightly and gives a wall rhythm even with no other ornament.",
      "Builders in Córdoba made it the signature of the emirate and caliphate. Later architects added lobes, points and interlacing, until the arch was as much decoration as support.",
    ],
    aside: {
      kind: "Debated",
      text: "The shape is not purely Islamic. Visigothic churches in Spain used horseshoe arches before 711, and earlier examples exist elsewhere. What al-Andalus did was refine it and spread it.",
    },
  },
  {
    id: "geometric-patterns",
    title: "Geometric patterns",
    photo: photos.tiles,
    caption: "Cut tilework in the Mexuar, Alhambra.",
    text: [
      "Star patterns begin with a circle divided into equal parts. Extend the lines, repeat the unit, and a pattern grows that could go on forever.",
      "In tile panels called alicatado, each colored piece was cut by hand and fitted like a puzzle. The appeal is often explained as a reflection of divine order, though makers left few written explanations of their own.",
    ],
  },
  {
    id: "calligraphy",
    title: "Calligraphy",
    photo: photos.mihrab,
    caption:
      "Gold script in the mihrab area of the Mezquita, set in glass mosaic.",
    text: [
      "Writing was the most honored of the arts because it carried the words of the Qur'an. On buildings it could bless, teach, praise a ruler or name a patron.",
      "Angular Kufic script suits stone and mosaic. By the Nasrid period flowing cursive ran beside it, and the Alhambra's walls held poems that describe the very rooms they decorate.",
    ],
  },
  {
    id: "courtyards-and-gardens",
    title: "Courtyards and gardens",
    photo: photos.doncellas,
    caption: "Patio de las Doncellas, Real Alcázar.",
    text: [
      "From the street, an Andalusi house gives little away. Life faces inward, toward a courtyard that brings light, air and privacy to every room.",
      "Palaces used the same idea on a grand scale. Sunken beds kept the tops of plants near floor level, so walking around the court could feel like walking over a carpet of leaves.",
    ],
  },
  {
    id: "fountains-and-water",
    title: "Fountains and water",
    photo: photos.arrayanes,
    caption: "Court of the Myrtles, Alhambra.",
    text: [
      "Water cools the air, covers noise and doubles a building in its reflection. In the Court of the Myrtles the pool is the main event, and the tower seems to float on it.",
      "In the Court of the Lions, narrow channels run from the central fountain into the surrounding halls, so that inside and outside share the same water.",
    ],
  },
  {
    id: "irrigation",
    title: "Irrigation",
    photo: photos.noria,
    caption:
      "The Albolafia waterwheel in Córdoba. The present wheel is a modern reconstruction.",
    text: [
      "None of the gardens would exist without engineering. Channels called acequias led river water along hillsides by gravity, and waterwheels called norias lifted it where gravity could not.",
      "Some of this built on Roman work. Andalusi farmers expanded it, added techniques from the Middle East and North Africa, and agreed rules for sharing water. Some channels are still in use.",
    ],
  },
  {
    id: "materials",
    title: "Materials and techniques",
    photo: photos.twoSisters,
    caption:
      "Muqarnas in the Hall of the Two Sisters: thousands of small plaster cells.",
    text: [
      "Cordoban builders worked in cut stone and reused Roman columns. Almohad builders favored brick and rammed earth, which were quick and strong. The Nasrids turned to plaster, wood and tile.",
      "Plaster could be carved while damp or cast in molds, then painted in bright colors that have mostly faded. Muqarnas vaults, made of small stacked cells, dissolve a ceiling into light and shadow.",
    ],
  },
];
