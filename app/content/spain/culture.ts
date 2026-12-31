import { photos } from "../photos";
import type { Person, Story } from "../types";

export const culture: Story[] = [
  {
    id: "food-and-agriculture",
    title: "Food and agriculture",
    photo: photos.huerta,
    caption: "The kitchen gardens of the Generalife, still planted today.",
    text: [
      "Irrigated plots around the towns grew fruit and vegetables all year. Rice, sugarcane, eggplant, spinach, artichokes and bitter oranges became established in Spain during this period.",
      "The language remembers. Arroz (rice), azúcar (sugar), aceite (oil) and naranja (orange) all came into Spanish through Arabic.",
    ],
    aside: {
      kind: "Debated",
      text: "Some historians call this an “agricultural revolution”. Others point out that several of these crops were already known in the Roman world, and that the change was slower.",
    },
  },
  {
    id: "science-and-mathematics",
    title: "Science and mathematics",
    photo: photos.ambassadors,
    caption: "Geometry overhead: the Hall of the Ambassadors, Alhambra.",
    text: [
      "Mathematics had daily uses: dividing inheritances, surveying land, finding the direction of Mecca. Maslama al-Majriti adapted the astronomical tables of al-Khwarizmi for Córdoba around the year 1000.",
      "In 11th-century Toledo, al-Zarqali designed an astrolabe that worked at any latitude. Translated into Latin, works from al-Andalus helped bring algebra, astronomy and Hindu-Arabic numerals to the rest of Europe.",
    ],
  },
  {
    id: "medicine-and-philosophy",
    title: "Medicine and philosophy",
    photo: photos.zahrawi,
    caption: "A manuscript of al-Zahrawi's treatise on surgery.",
    text: [
      "Al-Zahrawi, a physician of 10th-century Córdoba, wrote a medical encyclopedia whose section on surgery described and drew around 200 instruments. In Latin translation it was used in Europe for centuries.",
      "Philosophers asked how reason and revelation fit together. Averroes, a Muslim, and Maimonides, a Jew, were both born in 12th-century Córdoba, and both shaped the thought of Christian Europe.",
    ],
  },
  {
    id: "religion",
    title: "Religion and communities",
    photo: photos.synagogue,
    caption:
      "Córdoba's synagogue. It was built in 1315, under Christian rule, by artists working in the Andalusi style.",
    text: [
      "Muslims, Christians and Jews lived side by side. Christians and Jews had protected status: they could worship and keep their own courts, but paid a special tax and were not legal equals.",
      "Relations varied greatly. There were Jewish and Christian officials at court. There were also executions of Christians in 850s Córdoba, a massacre of Jews in Granada in 1066, and persecution under the early Almohads.",
    ],
    aside: {
      kind: "Interpretation",
      text: "This coexistence is often called convivencia. Some writers present it as a golden age of tolerance, others as a myth. Most historians now describe something in between that changed with time and place.",
    },
  },
  {
    id: "education-and-literature",
    title: "Education and literature",
    photo: photos.mezquitaMaqsura,
    caption: "The part of the Mezquita added by al-Hakam II, the book collector.",
    text: [
      "Children learned to read with the Qur'an, and mosques were places of advanced study. Al-Hakam II sent agents across the Islamic world to buy books. Lubna of Córdoba, a scholar and scribe, worked at his court.",
      "Poetry was a social skill. Princess Wallada of Córdoba is remembered for her literary gatherings and sharp verses. Andalusi poets also created the muwashshah, a song form that could end in everyday Romance speech.",
    ],
  },
  {
    id: "music",
    title: "Music and traditions",
    photo: photos.bayad,
    caption:
      "A lute player performs in the Story of Bayad and Riyad, a rare illustrated manuscript of the 13th century.",
    text: [
      "The singer Ziryab arrived from the East in 822 and became the star of the Córdoba court. He is credited with training a school of musicians whose influence lasted for generations.",
      "After the fall of Granada, exiles carried their music to North Africa. Orchestras in Morocco, Algeria and Tunisia still perform repertoires that trace their roots to al-Andalus.",
    ],
    aside: {
      kind: "Legend",
      text: "Ziryab is also said to have introduced toothpaste, asparagus and three-course meals. Most of this comes from a writer working some 800 years later, so treat it as part of his legend.",
    },
  },
  {
    id: "markets-and-trade",
    title: "Markets and trade",
    photo: photos.corral,
    caption:
      "The Corral del Carbón in Granada, a 14th-century inn and warehouse for merchants.",
    text: [
      "Markets clustered near the main mosque, with each trade on its own street. An inspector checked weights, prices and quality. Luxury goods such as silk were sold in a guarded market, the alcaicería.",
      "Almería shipped silk across the Mediterranean. Gold came north across the Sahara. The trade also included enslaved people, many of them captured in northern and eastern Europe or in frontier raids.",
    ],
  },
  {
    id: "art-and-everyday-life",
    title: "Art and everyday life",
    photo: photos.pyxis,
    caption:
      "An ivory casket made for the caliph's son al-Mughira in 968, now in the Louvre.",
    text: [
      "Royal workshops carved ivory boxes to hold perfumes and jewels. Potters made glazed bowls, and weavers made silks fine enough to be used in Christian churches to wrap relics.",
      "For most people, life centered on the home, the neighborhood oven and the bathhouse. Baths were places to wash before prayer and also to meet friends, with separate hours for women and men.",
    ],
  },
];

export const people: Person[] = [
  {
    id: "abd-al-rahman-i",
    name: "Abd al-Rahman I",
    dates: "731–788",
    role: "The exile who founded a dynasty",
    photo: photos.rahmanI,
    caption: "Statue in Almuñécar, the coast where he is said to have landed.",
    biography:
      "Born into the Umayyad family in Syria, he survived the massacre that ended his dynasty's rule in 750. After about five years on the run he crossed to Spain, defeated its governor in 756 and ruled for 32 years.",
    significance:
      "He turned a distant province into an independent state and began the great mosque of Córdoba. A rival caliph is said to have called him “the falcon of Quraysh” for having done it alone.",
    places: [{ name: "Mezquita", href: "/spain/cordoba#mezquita" }],
    aside: {
      kind: "Legend",
      text: "A poem in which he addresses a palm tree, an exile like himself, is attributed to him. It is one of the best-loved poems of al-Andalus, though its authorship cannot be proven.",
    },
  },
  {
    id: "abd-al-rahman-iii",
    name: "Abd al-Rahman III",
    dates: "About 890–961",
    role: "The first caliph of Córdoba",
    photo: photos.rahmanIii,
    caption:
      "A detail of 19th-century history painting. No portrait from his lifetime survives.",
    biography:
      "He became emir at about 21, when Umayyad control barely reached beyond Córdoba. His mother and one grandmother came from the Christian north. Over two decades he defeated rebels, then declared himself caliph in 929.",
    significance:
      "His reign of nearly 50 years was the political peak of al-Andalus. He built Medina Azahara and kept up diplomacy with both Constantinople and the German court.",
    places: [
      { name: "Medina Azahara", href: "/spain/cordoba#medina-azahara" },
      { name: "Mezquita", href: "/spain/cordoba#mezquita" },
    ],
  },
  {
    id: "al-hakam-ii",
    name: "Al-Hakam II",
    dates: "915–976",
    role: "The scholar caliph",
    photo: photos.hakam,
    caption: "A dirham struck in his name at Medina Azahara.",
    biography:
      "He was already in his mid-forties when he succeeded his father in 961, and had spent years overseeing building work and collecting books. His reign was mostly peaceful.",
    significance:
      "He extended the great mosque with its mihrab and mosaics, supported schools, and gathered one of the most famous libraries of the Middle Ages. He left the throne to a child, which opened the way for al-Mansur.",
    places: [
      { name: "Mezquita", href: "/spain/cordoba#mezquita" },
      { name: "Medina Azahara", href: "/spain/cordoba#medina-azahara" },
    ],
    aside: {
      kind: "Debated",
      text: "Medieval authors say his library held 400,000 volumes. Modern historians doubt the figure, and some think the real number was far smaller.",
    },
  },
  {
    id: "ibn-hazm",
    name: "Ibn Hazm",
    dates: "994–1064",
    role: "Poet, jurist and fearless critic",
    photo: photos.hazm,
    caption: "Statue near the old walls of Córdoba.",
    biography:
      "The son of a high official, he grew up in palace circles in Córdoba and lost everything in the civil war. He backed the Umayyads, was jailed and exiled, and finally gave up politics to write.",
    significance:
      "The Ring of the Dove, his book on love, is honest, funny and full of real people. He also wrote on law, history and comparative religion, and argued so sharply that his books were burned in Seville.",
    places: [
      { name: "Medina Azahara", href: "/spain/cordoba#medina-azahara" },
      { name: "Mezquita", href: "/spain/cordoba#mezquita" },
    ],
  },
  {
    id: "averroes",
    name: "Ibn Rushd (Averroes)",
    dates: "1126–1198",
    role: "The philosopher who explained Aristotle",
    photo: photos.averroes,
    caption: "Statue beside the walls of Córdoba.",
    biography:
      "Born in Córdoba to a family of judges, he served as a judge himself and as physician to the Almohad court. Late in life he fell from favor and was exiled to Lucena. He died in Marrakesh.",
    significance:
      "He wrote commentaries on nearly all of Aristotle and argued that philosophy and religion do not contradict each other. In Latin and Hebrew translation his work transformed European universities.",
    places: [
      { name: "Mezquita", href: "/spain/cordoba#mezquita" },
      { name: "Giralda", href: "/spain/seville#giralda" },
    ],
  },
  {
    id: "boabdil",
    name: "Muhammad XII (Boabdil)",
    dates: "About 1460 to the 1500s",
    role: "The last sultan of Granada",
    photo: photos.boabdil,
    caption:
      "A portrait traditionally said to show Boabdil. It may not be a true likeness.",
    biography:
      "He seized the throne from his father in 1482, was captured by Castile the next year, and spent much of his reign fighting his own relatives. He surrendered Granada in January 1492 and later left for Morocco.",
    significance:
      "He was long mocked as the man who lost Granada. More recent historians stress how few choices he had, and that he negotiated terms meant to protect his people. His date of death is uncertain.",
    places: [
      { name: "Alhambra", href: "/spain/granada#alhambra" },
      { name: "Albaicín", href: "/spain/granada#albaicin" },
    ],
    aside: {
      kind: "Legend",
      text: "He is said to have looked back at Granada and wept, and his mother to have told him to cry like a woman over what he could not defend like a man. The tale was written down later. The pass is still called the Moor's Sigh.",
    },
  },
];
