import { photos } from "../photos";
import { placeDetails, storyScene } from "../scenes";
import type { Destination } from "../types";
import { architecture } from "./architecture";
import { culture } from "./culture";
import { findPlace, findStory } from "./find";
import { sources } from "./sources";

export const granada: Destination = {
  slug: "granada",
  name: "Granada",
  line: "Snow above, water below, and a red palace in between.",
  hero: {
    id: "red-hill",
    photo: photos.alhambra,
    title: "The red one",
    place: "The Alhambra from San Nicolás",
    text: [
      "The name Alhambra comes from the Arabic for “the red one”, usually explained by the color of its walls. Behind them stood a complete royal town.",
      "From this side of the valley it looks like a fortress. The secret of the place is how plain the outside is, and how little it tells you about what is inside.",
    ],
  },
  scenes: [
    {
      id: "alhambra",
      photo: photos.lions,
      title: "The palace that reads like a poem",
      place: "Court of the Lions, Alhambra",
      text: [
        "Verses are carved into these walls, and some of them describe the very rooms you are standing in. The sultan Muhammad V built this courtyard in the 14th century.",
        "Twelve stone lions hold up the fountain at its center. Thin channels carry the water indoors, so the garden and the palace share a single stream.",
      ],
      ...placeDetails(findPlace("alhambra")),
    },
    {
      id: "darro",
      photo: photos.darroC,
      title: "The river under the city",
      place: "Carrera del Darro",
      text: [
        "The Darro slips between old houses and the foot of the Alhambra hill, crossed by little stone bridges. A few hundred yards on, it disappears: much of its course through the center was covered over from the 19th century.",
        "Upstream, the same river fed the channel that brought the Alhambra to life.",
      ],
    },
    {
      id: "honeycomb",
      photo: photos.twoSisters,
      title: "Five thousand tiny caves",
      place: "Hall of the Two Sisters, Alhambra",
      text: [
        "Look straight up and the ceiling seems to dissolve. It is made of thousands of small plaster cells, stacked and hung in a pattern called muqarnas.",
        "A poem on the walls compares the dome to the turning heavens. As the sun moves past the windows, the shadows move too, and so does the sky.",
      ],
    },
    {
      id: "albaicin",
      photo: photos.albaicin,
      title: "The hill that faces the palace",
      place: "The Albaicín",
      text: [
        "Before the Alhambra's palaces there was this hill. It filled with weavers, potters and refugees from cities further north, each small neighborhood with its own mosque, cistern and bath.",
        "The white houses still hide their gardens behind high walls. If you want the famous view of the Alhambra, this is where you stand.",
      ],
      ...placeDetails(findPlace("albaicin")),
    },
    {
      id: "generalife",
      photo: photos.generalife,
      title: "Where the sultans went to breathe",
      place: "The Generalife",
      text: [
        "A short walk uphill from the court, but a world away from it. This was the royal family's country house, with orchards, vegetable plots and a long pool of moving air and water.",
        "The arching jets are a modern touch. The sultans would have known a quieter sound.",
      ],
      ...placeDetails(findPlace("generalife")),
    },
    {
      id: "bathhouse",
      photo: photos.banuelo,
      title: "Starlight at noon",
      place: "El Bañuelo bathhouse",
      text: [
        "The holes in the roof let steam out and daylight in. In the 11th or 12th century people came to this bathhouse to wash, gossip and rest, moving from cold rooms to warm to hot.",
        "Many such baths were closed after the Christian conquest. This one survived, partly because houses were built over it.",
      ],
    },
    {
      id: "myrtles",
      photo: photos.arrayanes,
      title: "The tower that floats",
      place: "Court of the Myrtles, Alhambra",
      text: [
        "Ambassadors crossed this courtyard on their way to meet the sultan. The pool is so still that the great tower appears twice, once in stone and once in water.",
        "It was a clever welcome. Before saying a word, the ruler had shown that he could make a palace float.",
      ],
    },
    {
      id: "partal",
      photo: photos.partal,
      title: "The palace missing its ceiling",
      place: "The Partal, Alhambra",
      text: [
        "This is probably the oldest palace still standing in the Alhambra. In the 1880s a German banker, Arthur von Gwinner, bought it as a private house.",
        "He later handed it over to the Spanish state but took a carved wooden dome home with him. You can see it today in Berlin, in the Museum for Islamic Art.",
      ],
    },
    {
      id: "tilework",
      photo: photos.tiles,
      title: "Mathematics you can touch",
      place: "Tilework in the Mexuar, Alhambra",
      text: findStory(architecture, "geometric-patterns").text,
    },
    {
      id: "zafra-house",
      photo: photos.casaZafra,
      title: "A pool for a private sky",
      place: "Casa de Zafra, Albaicín",
      text: [
        "Not only sultans had courtyards. This house belonged to a well-off family in the last centuries of Muslim Granada, and it uses the same idea as the Alhambra on a smaller scale: a pool, a few arches, a square of sky.",
        "After the conquest it became part of a convent, which helped it survive.",
      ],
    },
    {
      id: "painted-kings",
      photo: photos.kingsHall,
      title: "Knights on a sultan's ceiling",
      place: "Hall of the Kings, Alhambra",
      text: [
        "Castles, ladies and knights in armor are not what you expect in a Muslim palace. These scenes were painted on leather and fixed to the ceiling around 1400.",
        "They look like the courtly art of Christian Europe. Who painted them is debated, but the message is clear enough: the border between these two worlds was always open to ideas.",
      ],
    },
    {
      id: "ambassadors",
      photo: photos.ambassadors,
      title: "Seven heavens in wood",
      place: "Hall of the Ambassadors, Alhambra",
      text: [
        "Thousands of pieces of wood fit together above the sultan's throne. The stars climb in rings toward a small dome at the top.",
        "Many scholars read it as the seven heavens described in Islamic tradition, with the ruler seated beneath them. A visitor looking up would have understood exactly where power was supposed to come from.",
      ],
    },
    {
      id: "white-wall",
      photo: photos.albaicinStreet,
      title: "Every balcony a garden",
      place: "A house in the Albaicín",
      text: [
        "Whitewash throws back the summer sun, and painted plates and iron flowers do the rest. Blue and green ceramics are a Granada specialty, often decorated with a pomegranate.",
        "The fruit is a pun as well as a symbol. In Spanish, granada means pomegranate, though the city's name may have a different origin.",
      ],
    },
    {
      id: "water-stairway",
      photo: photos.waterStair,
      title: "A staircase you can hear",
      place: "Water Stairway, Generalife",
      text: [
        "On this shaded stairway the handrails run with water. Hollow channels along the tops of the walls carry it down beside you, cool to the touch, to small fountains on each landing.",
        "It once led up to a little prayer room. The climb itself, among laurels and running water, prepared you for it.",
      ],
    },
    storyScene(findStory(culture, "markets-and-trade"), {
      id: "merchants-inn",
      title: "A night among merchants",
      place: "Corral del Carbón",
    }),
    {
      id: "long-water",
      photo: photos.generalifeWater,
      title: "A river led uphill",
      place: "Court of the Water Channel, Generalife",
      text: [
        "All this water comes from the Darro, several miles upstream. Engineers in the 13th century tapped the river high in its valley and led it along the hillside by gravity alone.",
        "By the time it reached here it was high above the river it came from. Without that channel there would be no Alhambra.",
      ],
    },
    {
      id: "sierra-nevada",
      photo: photos.sierraNevada,
      title: "The sultan on the mountain",
      place: "Sierra Nevada",
      text: [
        "Granada's summers are fierce, but snow stays on these peaks for much of the year. Mulhacén, the highest mountain in mainland Spain at 3,479 meters, is named after a sultan: Muley Hacén, the father of Boabdil.",
        "According to legend he asked to be buried up there, where nobody could disturb him.",
      ],
    },
  ],
  sources: [
    sources.unescoGranada,
    sources.metNasrid,
    sources.wikiAlhambra,
    sources.wikiGeneralife,
    sources.wikiAlbaicin,
    sources.partalDome,
  ],
};
