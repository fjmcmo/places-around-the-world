import { photos } from "../photos";
import { placeDetails, storyScene } from "../scenes";
import type { Destination } from "../types";
import { architecture } from "./architecture";
import { culture } from "./culture";
import { findPlace, findStory } from "./find";
import { sources } from "./sources";

export const cordoba: Destination = {
  slug: "cordoba",
  name: "Córdoba",
  line: "A city of columns, courtyards and orange trees.",
  hero: {
    id: "three-worlds",
    photo: photos.cordobaRiver,
    title: "Three worlds in one view",
    place: "The Guadalquivir, Córdoba",
    text: [
      "A Roman bridge crosses the river. Behind it stands a mosque begun in the 8th century, and rising through the middle of the mosque is a Renaissance cathedral.",
      "Nobody planned this view. Each people who ruled Córdoba built on top of the last, and enough survived for you to see all of them at once.",
    ],
  },
  scenes: [
    {
      id: "mezquita",
      photo: photos.mezquita,
      title: "A forest made of stone",
      place: "Mosque-Cathedral, Córdoba",
      text: [
        "More than 850 columns still hold up this hall, and many were already old when it was built. The first builders reused Roman and Visigothic columns that were too short, so they stacked one arch on top of another to raise the roof.",
        "The red and white stripes are simply brick and stone, taking turns.",
      ],
      ...placeDetails(findPlace("mezquita")),
    },
    {
      id: "patio",
      photo: photos.patio,
      title: "The secret is inside",
      place: "A patio during the May festival",
      text: [
        "In a hot city, the best room has no roof. Córdoba's houses turn a plain wall to the street and keep their flowers, wells and shade for the courtyard within.",
        "Every May, neighbors open their gates and compete for the finest patio. The contest dates from 1921, and UNESCO recognized the festival in 2012.",
      ],
    },
    {
      id: "flower-lane",
      photo: photos.floresC,
      title: "The lane that frames a tower",
      place: "Calleja de las Flores",
      text: [
        "This alley is only a few steps long and leads nowhere. Walk to the end, turn around, and the cathedral's bell tower appears between the flowerpots.",
        "Hidden inside that tower is an older one. The minaret of the great mosque was wrapped in new stone instead of being pulled down.",
      ],
    },
    {
      id: "maqsura",
      photo: photos.mezquitaMaqsura,
      title: "A space for one man",
      place: "The maqsura of the Mezquita",
      text: [
        "The caliph prayed here, screened from the crowd. Al-Hakam II built this part in the 960s, and his architects made the arches cross and weave until they look more like lace than structure.",
        "They do real work, though. The interlacing arches help carry the ribbed stone domes above.",
      ],
    },
    storyScene(findStory(architecture, "calligraphy"), {
      id: "gold-script",
      title: "Words made of gold",
      place: "Mosaic near the mihrab, Mezquita",
    }),
    {
      id: "roman-bridge",
      photo: photos.romanBridge,
      title: "Two thousand years of crossing",
      place: "The Roman Bridge",
      text: [
        "Romans first bridged the river here about 2,000 years ago. Floods, wars and repairs have replaced most of the stones since, so what you cross today is a patchwork of many centuries.",
        "The tower at the far end, the Calahorra, guarded the way into the city. Fans of Game of Thrones may know the bridge as Volantis.",
      ],
    },
    {
      id: "medina-azahara",
      photo: photos.medinaAzahara,
      title: "The city that lasted 70 years",
      place: "Medina Azahara, outside Córdoba",
      text: [
        "A caliph built this palace-city in the 10th century to impress the world. Ambassadors rode through these arches toward a throne hall lined with carved stone.",
        "Within about 70 years it had been sacked and abandoned. For centuries people carried away its stones, and only around a tenth has been excavated.",
      ],
      ...placeDetails(findPlace("medina-azahara")),
    },
    {
      id: "tree-of-stone",
      photo: photos.medinaDecor,
      title: "A garden carved in stone",
      place: "Panel from Medina Azahara",
      text: [
        "Look closely: a single stem climbs the middle, and every leaf grows from it. Panels like this covered the walls of the caliph's reception hall.",
        "They were found smashed into thousands of pieces. Archaeologists have spent decades putting them back together, like an enormous jigsaw puzzle.",
      ],
    },
    {
      id: "orange-court",
      photo: photos.mezquitaCourt,
      title: "Trees in rows, like columns",
      place: "Courtyard of the Mezquita",
      text: [
        "Worshippers once washed here before prayer. The hall behind originally opened straight onto the courtyard, so the lines of trees outside continued as lines of columns within.",
        "Most of those openings were later walled up, which is why the inside feels so much darker today than it once did.",
      ],
    },
    {
      id: "viana",
      photo: photos.viana,
      title: "One house, twelve patios",
      place: "Palacio de Viana",
      text: [
        "Most homes are proud of one courtyard. This noble palace collected twelve as it swallowed the houses around it over the centuries.",
        "Each has its own mood: one for arriving by carriage, one for growing lemons, one just for cats and shade. The cobbles underfoot are set in patterns by hand.",
      ],
    },
    {
      id: "salmorejo",
      photo: photos.salmorejo,
      title: "Lunch in a heat wave",
      place: "Salmorejo, Córdoba's cold soup",
      text: [
        "Tomatoes, bread, garlic and olive oil, blended until thick enough to hold up a spoon. It is served cold, usually with ham and chopped egg.",
        "The caliphs never tasted this version. Tomatoes came from the Americas after 1492, so the red soup is a much later twist on older mixtures of bread, garlic and oil.",
      ],
    },
    {
      id: "old-town",
      photo: photos.cordobaStreetD,
      title: "Streets built for shade",
      place: "The old town",
      text: [
        "The lanes near the Mezquita are narrow on purpose. Tall walls set close together keep the sun off the ground for most of the day.",
        "Look at the sign above the street. It reads “Omeyas”, the Spanish name of the Umayyads, the family who ruled from here a thousand years ago.",
      ],
    },
    {
      id: "royal-gardens",
      photo: photos.alcazarCordoba,
      title: "Where Columbus made his case",
      place: "Alcázar de los Reyes Cristianos",
      text: [
        "These pools belong to a royal fortress begun in 1328, after the city had become Christian. Ferdinand and Isabella used it as a base for their war against Granada.",
        "Columbus came to Córdoba in 1486 to ask them for ships. He would wait six years for a yes.",
      ],
    },
    {
      id: "choir",
      photo: photos.mezquitaChoir,
      title: "A cathedral inside a mosque",
      place: "Choir of the cathedral, Mezquita",
      text: [
        "Walk toward the middle of the striped arches and the ceiling suddenly lifts. In 1523 builders cut into the old prayer hall to raise a cathedral, against the wishes of the city council.",
        "The carved stalls were added in the 18th century. Two religions, and two ideas of what a holy space should feel like, stand a few steps apart.",
      ],
    },
    storyScene(findStory(architecture, "irrigation"), {
      id: "waterwheel",
      title: "A wheel that lifted a river",
      place: "The Albolafia waterwheel",
    }),
    storyScene(findStory(culture, "religion"), {
      id: "synagogue",
      title: "A small room with a long memory",
    }),
  ],
  sources: [
    sources.unescoCordoba,
    sources.unescoMedina,
    sources.metUmayyad,
    sources.wikiMezquita,
    sources.wikiMedina,
  ],
};
