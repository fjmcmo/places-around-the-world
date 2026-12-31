import { photos } from "../photos";
import { eventScene, storyScene } from "../scenes";
import type {
  Destination,
  Scene,
  Story,
  TimelineEvent,
  TravelNotes,
} from "../types";
import { findStory } from "./find";
import { sources } from "./sources";

const timeline: TimelineEvent[] = [
  {
    id: "valentia",
    years: "138 BC",
    title: "Roman foundation",
    summary: "Veteran soldiers are settled on an island in the Turia river.",
    text: [
      "The consul Decimus Junius Brutus settled discharged soldiers at a place named Valentia, a word for strength or valor. The site controlled a crossing on the coastal road.",
      "Pompey's army destroyed the town in 75 BC during a Roman civil war. It was rebuilt and flourished again under the early Empire.",
    ],
    change:
      "A planned town with a forum, baths and warehouses set the center of the city, which has stayed in the same spot ever since.",
    photo: photos.almoina,
    caption:
      "Roman columns at L'Almoina, the archaeological center beside the cathedral.",
  },
  {
    id: "balansiya",
    years: "700s–1238",
    title: "Muslim Balansiya",
    summary:
      "The city becomes Balansiya, ringed by gardens and, for a time, its own kingdom.",
    text: [
      "Valencia came under Muslim rule in the early 700s. Abd Allah, a son of Abd al-Rahman I, governed the area and built a garden estate at Ruzafa, which is now a lively neighborhood.",
      "After the caliphate fell, Balansiya became a taifa. Its 11th-century ruler Abd al-Aziz gave it strong new walls, parts of which can still be seen in El Carmen.",
    ],
    change:
      "Farmers expanded the network of irrigation channels that still waters the fields. Rice, citrus and sugarcane became part of the landscape.",
    photo: photos.banos,
    caption:
      "The Baños del Almirante. Built just after the Christian conquest, they follow the Islamic bathhouse plan.",
  },
  {
    id: "el-cid",
    years: "1094–1102",
    title: "El Cid's Valencia",
    summary: "A Castilian warlord takes the city and rules it as his own.",
    text: [
      "Rodrigo Díaz de Vivar had fought for both Christian and Muslim rulers. In 1094, after a long siege, he took Valencia for himself and then beat back an Almoravid army.",
      "He died in 1099. His wife, Jimena, held the city until 1102, when the Christians left and the Almoravids moved in.",
    ],
    change:
      "The mosque was briefly a cathedral. The episode was short, but it turned a real and complicated soldier into Spain's most famous epic hero.",
    figures: [
      { name: "Rodrigo Díaz, El Cid", note: "from the Arabic sayyid, “lord”" },
      { name: "Jimena Díaz", note: "ruled Valencia after his death" },
    ],
    photo: photos.cidCharter,
    caption:
      "El Cid's 1098 gift to Valencia's cathedral, a document he is thought to have signed himself.",
    aside: {
      kind: "Legend",
      text: "The tale that Jimena strapped El Cid's body to his horse to win a last battle is fiction. It grew up long after his death.",
    },
  },
  {
    id: "james-i",
    years: "1238",
    title: "James I's conquest",
    summary: "The king of Aragon besieges the city, which negotiates its surrender.",
    text: [
      "James I of Aragon camped outside the walls in spring 1238. The ruler, Zayyan ibn Mardanish, agreed to surrender on 28 September, and James entered on 9 October. That date is still the region's holiday.",
      "Muslims in the city had to leave or resettle, but in the countryside they remained the majority for generations.",
    ],
    change:
      "Land and houses were divided among Catalan and Aragonese settlers. The main mosque became the cathedral.",
    figures: [
      { name: "James I", note: "known as the Conqueror" },
      { name: "Zayyan ibn Mardanish", note: "the last Muslim ruler of Valencia" },
    ],
    photo: photos.james,
    caption: "James I in a later, imagined portrait.",
  },
  {
    id: "kingdom",
    years: "1238–1707",
    title: "The Kingdom of Valencia",
    summary: "A kingdom with its own laws, parliament and money.",
    text: [
      "James made Valencia a separate kingdom within the Crown of Aragon instead of handing it to his nobles. Its laws, the Furs, limited what the king could do.",
      "New city walls went up in the 1300s. The kingdom kept its institutions until 1707, when Philip V abolished them after the Battle of Almansa.",
    ],
    change:
      "Valencia gained an identity of its own, with a language, laws and institutions that people still refer to today.",
    photo: photos.serranos,
    caption: "The Torres de Serranos, a city gate finished in 1398.",
  },
  {
    id: "golden-age",
    years: "1400s",
    title: "Valencia's Golden Age",
    summary: "Silk, banking and books make it one of the great Mediterranean cities.",
    text: [
      "In the 15th century Valencia became the largest city in the Crown of Aragon. Merchants came from Italy and Germany, and the Silk Exchange was built to show off the city's credit.",
      "Ausiàs March wrote his poems here. Joanot Martorell's novel Tirant lo Blanch was printed here in 1490, and the first book of literature printed in Spain, a collection of poems, is dated to 1474. A local family, the Borgias, produced two popes.",
    ],
    change:
      "Wealth paid for Gothic palaces and churches. But a riot in 1391 had already destroyed the Jewish quarter, and in 1609 the expulsion of the Moriscos emptied much of the countryside.",
    photo: photos.lonja,
    caption: "The trading hall of the Silk Exchange.",
  },
  {
    id: "industrial",
    years: "1800s–1930s",
    title: "Industrial development",
    summary: "The walls come down, and oranges, tiles and trains arrive.",
    text: [
      "After the silk industry declined, Valencia grew by exporting oranges and making furniture, ceramics and metal goods. The medieval walls were demolished from 1865 to give work and make room.",
      "A regional exhibition in 1909 announced a modern city. The Estació del Nord opened in 1917 and the Central Market in 1928, both decorated with local tiles and pictures of local crops.",
    ],
    change:
      "Valencia spread beyond its medieval outline, with new avenues, factories and a working-class movement.",
    photo: photos.nord,
    caption: "The Estació del Nord, trimmed with ceramic oranges.",
  },
  {
    id: "modern",
    years: "1936–today",
    title: "Modern Valencia",
    summary: "War, flood and reinvention.",
    text: [
      "Valencia was the capital of the Spanish Republic from November 1936 to October 1937, during the Civil War. In October 1957 the Turia flooded the city, and the river was moved to a new channel to the south.",
      "The old riverbed became a park, ending at the City of Arts and Sciences. In October 2024 the new channel spared most of the city from catastrophic floods, but towns to the south were devastated and more than 220 people died.",
    ],
    change:
      "Democracy brought self-government to the Valencian region in 1982 and official status for the Valencian language. How to live safely with water is again an urgent question.",
    photo: photos.artsNight,
    caption: "The City of Arts and Sciences, at the end of the old riverbed.",
  },
];

const stories: Story[] = [
  {
    id: "islamic-history",
    title: "Traces of Balansiya",
    photo: photos.carmen,
    caption: "A street in El Carmen, in the old town.",
    text: [
      "In the old town, Ciutat Vella, the curving lanes of El Carmen follow the line of the 11th-century Muslim wall. Pieces of its towers stand between apartment buildings and street art.",
      "Place names carry the memory too. Ruzafa comes from a garden estate, and the many towns around Valencia that begin with Beni- or Al- have Arabic roots.",
    ],
  },
  {
    id: "agriculture",
    title: "The garden around the city",
    photo: photos.barraca,
    caption:
      "A barraca at El Palmar, the traditional farmhouse of the wetlands.",
    text: [
      "The horta is the ring of small irrigated fields around Valencia, fed by medieval channels. It still grows vegetables, oranges and tiger nuts within sight of apartment blocks.",
      "To the south lies the Albufera, a freshwater lagoon edged with rice fields. The fields flood and drain through the year, so the view changes from mirror to green to gold.",
    ],
  },
  {
    id: "turia",
    title: "The river that became a park",
    photo: photos.turia,
    caption: "The Turia Garden runs through the city under its old bridges.",
    text: [
      "For two thousand years the Turia fed Valencia and flooded it. After the disaster of 1957 the river was diverted, and officials considered using the dry bed for a highway.",
      "Residents campaigned for a park instead, with the slogan “The Turia's riverbed is ours, and we want it green.” Today it is a garden several miles long that passes beneath medieval and modern bridges.",
    ],
  },
  {
    id: "water-tribunal",
    title: "A court for water",
    photo: photos.tribunal,
    caption: "The tribunal in session at the cathedral's Apostles' Door.",
    text: [
      "On Thursdays at noon, elected farmers in black smocks sit outside the cathedral and settle disputes over irrigation. Everything is spoken aloud, and nobody brings a lawyer.",
      "UNESCO recognizes the court as living heritage and traces such tribunals to al-Andalus. It still has real authority over the channels it governs.",
    ],
    aside: {
      kind: "Debated",
      text: "It is often said to have been founded in 960. The tradition is certainly medieval, but no document proves that exact date.",
    },
  },
  {
    id: "silk-exchange",
    title: "The Silk Exchange",
    photo: photos.lonjaExt,
    caption: "Built like a castle on the outside, for the business of trust.",
    text: [
      "La Lonja de la Seda was begun in 1482 under the master mason Pere Compte. In its main hall, twisted columns rise like palm trunks and open into the ceiling.",
      "A Latin inscription around the walls promises merchants that honest trade will be rewarded, in this life and the next. UNESCO lists the building as a masterpiece of late Gothic architecture.",
    ],
  },
  {
    id: "historic-architecture",
    title: "A cathedral of many centuries",
    photo: photos.cathedralInterior,
    caption: "Inside the cathedral, begun in the 13th century.",
    text: [
      "Valencia Cathedral stands where a Roman temple, a Visigothic church and the main mosque are thought to have stood. Its three main doors are Romanesque, Gothic and Baroque.",
      "Inside is an agate cup venerated as the Holy Grail. The upper cup is ancient, probably made around the time of Christ, but its link to the Last Supper is a matter of faith.",
    ],
  },
  {
    id: "mediterranean",
    title: "A Mediterranean city",
    photo: photos.market,
    caption: "The Central Market, opened in 1928.",
    text: [
      "Valencia lives outdoors and shops daily. The Central Market brings together the fields, the lagoon and the sea under one tiled and glazed roof.",
      "To the east, the old fishing district of El Cabanyal keeps its rows of tiled houses near the beach. The painter Joaquín Sorolla, born in Valencia in 1863, made this coast's light famous.",
    ],
  },
  {
    id: "food",
    title: "Paella and its rules",
    photo: photos.paella,
    caption: "Paella takes its name from the pan it is cooked in.",
    text: [
      "Paella began as a midday meal for farm workers, cooked outdoors over a wood fire. The Valencian version uses chicken, rabbit, flat green beans and large white beans. Seafood paella came later, on the coast.",
      "The other local classic is horchata, a cold drink pressed from tiger nuts. It is served with long sweet pastries called fartons.",
    ],
  },
  {
    id: "fallas",
    title: "Fallas: a year of work, burned in a night",
    photo: photos.crema,
    caption: "The cremà, the burning that ends the festival.",
    text: [
      "Every March, neighborhoods fill the streets with giant satirical sculptures. After days of parades, flowers and midday firecracker concerts, nearly all of them are burned on the night of March 19, Saint Joseph's Day.",
      "UNESCO added the festival to its list of intangible heritage in 2016.",
    ],
    aside: {
      kind: "Legend",
      text: "The usual explanation is that carpenters burned the wooden lamp stands they no longer needed as the days grew longer. Written evidence for the festival starts in the 18th century, and its true origin is unclear.",
    },
  },
];

const club = {
  history: [
    "Valencia Football Club was founded in March 1919 by a group of friends who met at the Bar Torino. Its first ground was at Algirós. Mestalla opened on 20 May 1923 and took its name from the irrigation channel that ran beside it.",
    "The 1940s brought three league titles and a feared front line known as the “electric attack”. Two European Fairs Cups followed in the early 1960s, and in 1980 the club won the Cup Winners' Cup on penalties against Arsenal.",
    "The best modern years came after 1999: Champions League finals in 2000 and 2001, league titles in 2002 and 2004, and the UEFA Cup in 2004. In 2019, its centenary year, Valencia beat Barcelona to win the Copa del Rey for the eighth time.",
  ],
  stadium: [
    "Mestalla is known for steep stands that push the crowd close to the field. The flood of 1957 damaged it badly, and it was repaired and later expanded.",
    "The club plans to move to a new stadium in summer 2027, so 2026–27 is expected to be the last league season here.",
  ],
  city: [
    "The club's story follows the city's: the farm channel in its name, the flood, the years of ambition and debt. Leaving Mestalla means leaving a neighborhood that has organized its weekends around soccer for a century.",
  ],
  players: [
    {
      name: "Edmundo “Mundo” Suárez",
      note: "the great goalscorer of the 1940s title teams",
    },
    {
      name: "Antonio Puchades",
      note: "a farmer's son from nearby Sueca who ran the midfield in the 1950s",
    },
    {
      name: "Mario Kempes",
      note: "the Argentine striker who won the World Cup in 1978 and the Cup Winners' Cup with Valencia in 1980",
    },
    {
      name: "Gaizka Mendieta",
      note: "captain and playmaker of the teams that reached two Champions League finals",
    },
    {
      name: "Santiago Cañizares and David Albelda",
      note: "the goalkeeper and midfielder at the core of the 2002 and 2004 champions",
    },
    {
      name: "David Villa",
      note: "one of the club's top scorers, who won the 2010 World Cup with Spain",
    },
  ],
};

const travel: { city: TravelNotes; mestalla: TravelNotes } = {
  city: {
    why: "For the old town, the Silk Exchange and paella where it began.",
    goodToKnow: [
      "The Water Tribunal meets on Thursdays at noon.",
      "During Fallas in mid-March, rooms fill up months ahead.",
    ],
  },
  mestalla: {
    why: "To see a match in the old stadium before the club moves out.",
    goodToKnow: [
      "2026–27 is expected to be the last league season at Mestalla. Check the date of the move before booking.",
    ],
  },
};

const event = (id: string, changes: Partial<Scene> = {}): Scene => {
  const found = timeline.find((candidate) => candidate.id === id);
  if (!found) throw new Error(`Unknown event: ${id}`);
  return { ...eventScene(found), ...changes };
};
const story = (id: string, changes: Partial<Scene> = {}): Scene =>
  storyScene(findStory(stories, id), changes);

export const mestallaWhy = travel.mestalla.why;

export const valencia: Destination = {
  slug: "valencia",
  name: "Valencia",
  line: "Silk and smoke, oranges and sea light.",
  hero: {
    id: "city-at-dawn",
    photo: photos.valenciaDawn,
    title: "A city between a garden and the sea",
    place: "Valencia at first light",
    text: [
      "Romans founded it, Muslim farmers watered it, silk merchants made it rich, and a flood gave it the park that now winds through its middle.",
      "Valencia faces the Mediterranean but has always lived from the fields behind it. That is why its great symbols are an orange, a pan of rice and a very old agreement about water.",
    ],
    more: [
      { title: "Why I want to go", text: [travel.city.why] },
      { title: "Good to know before going", text: travel.city.goodToKnow },
    ],
  },
  scenes: [
    story("silk-exchange", {
      photo: photos.lonja,
      title: "Palm trees made of stone",
      place: "La Lonja, the Silk Exchange",
      more: [
        {
          title: "The century that paid for it",
          text: timeline.find(({ id }) => id === "golden-age")?.text,
        },
      ],
    }),
    {
      id: "albufera",
      photo: photos.albuferaSunset,
      title: "Where the rice comes from",
      place: "The Albufera lagoon",
      text: [
        "Its Arabic name means “the little sea”. A few miles south of the city, this shallow lagoon is separated from the Mediterranean by a strip of dunes and pines.",
        "Rice fields surround it, flooded for part of the year. At sunset, boatmen take people out simply to watch the water change color.",
      ],
    },
    story("fallas", {
      title: "A year of work, burned in a night",
      place: "The last night of Fallas",
    }),
    {
      id: "falla-monument",
      photo: photos.falla,
      title: "A cartoon as tall as a house",
      place: "A falla monument",
      text: [
        "Artists spend most of a year on these towering figures, which poke fun at politicians, celebrities and the neighbors. They stand in the street for only a few days.",
        "Then comes the fire. Each year the public votes to save one small figure, the ninot indultat or “pardoned puppet”, and it goes to a museum.",
      ],
    },
    {
      id: "falleras",
      photo: photos.falleras,
      title: "Silk on the street",
      place: "Falleras in festival dress",
      text: [
        "The dresses recall the 18th century, when Valencia was a city of silk weavers. Some are still made from patterns kept by local workshops, and a fine one can cost as much as a car.",
        "During Fallas, thousands of people in these clothes carry flowers to the Virgin, whose giant cloak is built from the bouquets.",
      ],
    },
    {
      id: "mestalla",
      photo: photos.mestalla,
      title: "The last season of an old giant",
      place: "Mestalla, home of Valencia CF",
      text: [
        "Mestalla opened in 1923 and is famous for stands so steep that the crowd seems to hang over the field. It is named after an irrigation channel that ran beside it.",
        "The club plans to move to a new stadium in summer 2027, so 2026–27 is expected to be its last league season here.",
      ],
      more: [
        {
          title: "Why I want to go",
          text: [travel.mestalla.why, ...travel.mestalla.goodToKnow],
        },
        { title: "The story of the club", text: club.history },
        { title: "The stadium", text: club.stadium.slice(0, 1) },
        {
          title: "Legendary players",
          rows: club.players.map(({ name, note }) => ({
            label: name,
            text: note,
          })),
        },
        { title: "The club and the city", text: club.city },
      ],
    },
    {
      id: "empty-seat",
      photo: photos.mestallaExt,
      title: "The fan who never leaves",
      place: "Outside Mestalla",
      text: [
        "One seat inside is always taken. It holds a bronze statue of Vicente Navarro, a supporter who lost his sight but kept coming to matches with his son, who described the play to him.",
        "Fans call themselves valencianistas, and the bat on the club's crest is the same one that watches over the city's coat of arms.",
      ],
    },
    {
      id: "kempes",
      photo: photos.kempes,
      title: "“El Matador”",
      place: "Mario Kempes",
      text: [
        "The Argentine striker arrived in 1976 and was twice the top scorer in Spain. In 1978 he scored two goals in a World Cup final and won it for Argentina.",
        "Two years later he helped Valencia to the European Cup Winners' Cup, won on penalties against Arsenal.",
      ],
    },
    story("food", {
      title: "Rice with rules",
      place: "The paella contest in Sueca, near Valencia",
    }),
    {
      id: "horchata",
      photo: photos.horchata,
      title: "Milk from a tiger nut",
      place: "Horchata and fartons",
      text: [
        "It looks like milk, but there is none in it. Horchata is pressed from chufas, small sweet tubers grown in the sandy fields just north of the city.",
        "Drink it ice cold and dip in a farton, a long soft pastry shaped for the glass. The village of Alboraya is the place to go for it.",
      ],
    },
    story("mediterranean", {
      title: "A cathedral of vegetables",
      place: "The Central Market",
    }),
    story("islamic-history", {
      id: "el-carmen",
      title: "A street shaped by a vanished wall",
      place: "El Carmen, in the old town",
      more: [
        {
          title: "When the city was Balansiya",
          text: timeline.find(({ id }) => id === "balansiya")?.text,
        },
      ],
    }),
    {
      id: "mascleta",
      photo: photos.mascleta,
      title: "Fireworks you feel in your ribs",
      place: "A mascletà",
      text: [
        "At two in the afternoon, when fireworks can hardly be seen, Valencia sets them off anyway. A mascletà is made for the ears and the chest: a rhythm of explosions that builds until the ground shakes.",
        "In the first weeks of March there is one every day in front of the city hall. The smoke clears, everybody claps, and it is time for lunch.",
      ],
    },
    {
      id: "beach",
      photo: photos.beach,
      title: "The light Sorolla painted",
      place: "The city beach",
      text: [
        "Joaquín Sorolla was born in Valencia in 1863 and kept returning to this shore to paint children, fishermen and white cloth in the sun. He worked outdoors, and grains of sand are said to be stuck in some of the paint.",
        "Behind the beach, El Cabanyal still has the bright tiled houses of its fishing families.",
      ],
    },
    {
      id: "palms",
      photo: photos.beachD,
      title: "The long walk to the water",
      place: "Palms near the beach",
      text: [
        "For most of its history Valencia kept its distance from the sea. The old town stands a couple of miles inland, and the port and fishing villages were places of their own.",
        "Now a tram ride joins them. Come in the evening, when the heat drops and the whole city seems to be out for a walk.",
      ],
    },
    story("water-tribunal", {
      title: "A court for water",
      place: "The Water Tribunal, Thursdays at noon",
    }),
    {
      id: "boatman",
      photo: photos.fisher,
      title: "Moving without a sound",
      place: "On the Albufera",
      text: [
        "The lagoon is so shallow that boatmen can push along the bottom with a long pole. Fishing families have worked it for centuries, and some fishing places are still handed out by drawing lots.",
        "Eel is the prize. In the village of El Palmar it goes into all i pebre, a stew with garlic and paprika.",
      ],
    },
    story("agriculture", {
      title: "A house built from the marsh",
      place: "A barraca at El Palmar",
    }),
    {
      id: "arts-and-sciences",
      photo: photos.artsNight,
      title: "A skeleton at the end of a river",
      place: "City of Arts and Sciences",
      text: [
        "White ribs, a giant eye, a helmet with a feather: the opera house, planetarium and science museum look like creatures washed up in shallow pools. Santiago Calatrava, who designed most of them, was born in Valencia.",
        "They stand in the old bed of the Turia. The river that used to run here was moved after the flood of 1957.",
      ],
      more: [
        {
          title: "War, flood and reinvention",
          text: timeline.find(({ id }) => id === "modern")?.text,
        },
      ],
    },
    story("turia", { place: "The Turia Garden" }),
    {
      id: "serranos",
      photo: photos.serranos,
      title: "The gate that guarded the Prado",
      place: "Torres de Serranos",
      text: [
        "Finished in 1398, this was the main gate to the city, and later a prison for nobles. It survived when the walls around it came down in 1865.",
        "During the Civil War it had a stranger job. Masterpieces evacuated from the Prado in Madrid were stored inside, protected from bombs by the thick medieval vaults.",
      ],
      more: [
        {
          title: "The kingdom behind the gate",
          text: timeline.find(({ id }) => id === "kingdom")?.text,
        },
      ],
    },
    event("el-cid", {
      title: "A warlord's gift",
      place: "El Cid in Valencia, 1094–1099",
    }),
    event("james-i", {
      title: "The day the city changed hands",
      place: "9 October 1238",
    }),
    {
      id: "station",
      photo: photos.nord,
      title: "Oranges on the roof",
      place: "Estació del Nord",
      text: [
        "Look at the front of this railroad station and you will find ceramic oranges and blossoms among the towers. It opened in 1917, when the fruit was making the region rich.",
        "Inside, mosaics wish travelers a good journey in several languages.",
      ],
      more: [
        {
          title: "The city that oranges built",
          text: timeline.find(({ id }) => id === "industrial")?.text,
        },
      ],
    },
    {
      id: "bathhouse",
      photo: photos.banos,
      title: "A bathhouse with borrowed stars",
      place: "Baños del Almirante",
      text: [
        "It looks like a Muslim bathhouse, with star-shaped openings and rooms that go from cool to hot. But it was built in the early 1300s, decades after the Christian conquest.",
        "Some habits were too pleasant to give up. People went on bathing here, in one way or another, until the 20th century.",
      ],
    },
    story("historic-architecture", {
      id: "cathedral",
      title: "A cup in a side chapel",
      place: "Valencia Cathedral",
    }),
    event("valentia", {
      title: "The first Valencia",
      place: "L'Almoina, beneath the old town",
      more: [
        {
          title: "After the Romans",
          text: [
            "As Roman authority faded, bishops became the city's most important figures. A cathedral complex grew near the old forum, close to where Saint Vincent was believed to have been martyred in 304.",
            "In the mid-500s Bishop Justinian repaired churches and hosted a church council. Much of the building stone was taken from Roman monuments.",
          ],
        },
      ],
    }),
    {
      id: "dusk",
      photo: photos.albuferaBoats,
      title: "The last color of the day",
      place: "The Albufera at dusk",
      text: [
        "The stakes and nets belong to fishermen, and the reeds to herons and ducks. The lagoon has shrunk over the centuries as farmers turned its edges into rice fields, and it is now a protected natural park.",
        "Stay after sunset. For a few minutes the water holds more light than the sky.",
      ],
    },
  ],
  sources: [
    sources.valenciaHistory,
    sources.wikiValencia,
    sources.unescoLonja,
    sources.unescoWater,
    sources.unescoFallas,
    sources.prado,
    sources.flood2024,
    sources.valenciaCf,
    sources.wikiValenciaCf,
    sources.newMestalla,
  ],
};
