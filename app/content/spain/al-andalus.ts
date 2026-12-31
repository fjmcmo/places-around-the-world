import { photos } from "../photos";
import type { Period, TimelineEvent } from "../types";

export const periods: Period[] = [
  { label: "Conquest", from: 711, to: 756, eventId: "conquest" },
  { label: "Emirate of Córdoba", from: 756, to: 929, eventId: "emirate" },
  { label: "Caliphate", from: 929, to: 1031, eventId: "caliphate" },
  { label: "Taifas", from: 1031, to: 1086, eventId: "taifas" },
  {
    label: "Almoravids and Almohads",
    from: 1086,
    to: 1238,
    eventId: "almoravids-almohads",
  },
  { label: "Nasrid Granada", from: 1238, to: 1492, eventId: "nasrids" },
];

export const alAndalus: TimelineEvent[] = [
  {
    id: "conquest",
    years: "711",
    title: "Muslim conquest of Iberia",
    summary:
      "A largely Berber army crosses from North Africa, and the Visigothic kingdom collapses.",
    text: [
      "In 711 Tariq ibn Ziyad crossed the strait and defeated the Visigothic king Roderic, whose kingdom was already divided over the throne. Musa ibn Nusayr, the governor of North Africa, followed with more troops.",
      "Within about a decade most of the peninsula was under Muslim rule. Some cities were taken by force. Others negotiated: a treaty of 713 let the Visigothic noble Theodemir keep his lands and his people keep their Christian faith in return for tribute.",
    ],
    change:
      "Iberia became al-Andalus, a western province of the Umayyad caliphate in Damascus. Arabic and Islam arrived, but conversion took generations, and Christians and Jews remained a large part of the population.",
    figures: [
      { name: "Tariq ibn Ziyad", note: "the commander who led the crossing" },
      { name: "Musa ibn Nusayr", note: "governor of North Africa" },
      { name: "Roderic", note: "the last Visigothic king to rule from Toledo" },
    ],
    photo: photos.gibraltar,
    caption:
      "Gibraltar takes its name from the Arabic Jabal Tariq, “Tariq's mountain”.",
    aside: {
      kind: "Legend",
      text: "Later stories say Count Julian of Ceuta invited the invasion to avenge his daughter, and that Tariq burned his boats so nobody could retreat. Neither appears in sources from the time.",
    },
  },
  {
    id: "emirate",
    years: "756",
    title: "The Emirate of Córdoba",
    summary:
      "An exiled Umayyad prince takes Córdoba and founds a dynasty independent of the East.",
    text: [
      "In 750 the Abbasids overthrew the Umayyads and killed most of the family. Abd al-Rahman, a grandson of the caliph Hisham, escaped and spent years on the run across North Africa.",
      "He landed in Spain in 755, won a battle outside Córdoba the next year, and took the title of emir. In the 780s he began the city's great mosque.",
    ],
    change:
      "Al-Andalus now had its own ruler and capital. Córdoba started to grow from a provincial town into one of the largest cities in western Europe.",
    figures: [
      {
        name: "Abd al-Rahman I",
        note: "the exile who founded the dynasty",
        href: "/spain/culture#abd-al-rahman-i",
      },
    ],
    photo: photos.mezquitaCourt,
    caption: "The courtyard of the great mosque that Abd al-Rahman I began.",
  },
  {
    id: "caliphate",
    years: "929",
    title: "The Caliphate of Córdoba",
    summary:
      "Abd al-Rahman III claims the highest title in Islam, and Córdoba reaches its height.",
    text: [
      "Abd al-Rahman III inherited a state worn down by revolts. After regaining control he declared himself caliph in 929, putting himself on a level with the Abbasids in Baghdad and the Fatimids in North Africa.",
      "He built a palace-city, Medina Azahara, to match the claim. Embassies came from Constantinople and the German court. His son al-Hakam II filled a famous library and gave the great mosque its most beautiful extension.",
    ],
    change:
      "Al-Andalus became a Mediterranean power. Córdoba drew scholars, craftspeople and merchants, and its luxury goods were prized by Christian courts to the north.",
    figures: [
      {
        name: "Abd al-Rahman III",
        note: "the first caliph of Córdoba",
        href: "/spain/culture#abd-al-rahman-iii",
      },
      {
        name: "Al-Hakam II",
        note: "the scholar caliph",
        href: "/spain/culture#al-hakam-ii",
      },
      {
        name: "Hasdai ibn Shaprut",
        note: "a Jewish physician who became one of the caliph's leading diplomats",
      },
    ],
    photo: photos.rahmanIii,
    caption:
      "Abd al-Rahman III's court, imagined by Dionís Baixeras in 1885. It is a 19th-century painting, not a record of the event.",
  },
  {
    id: "taifas",
    years: "1009–1031",
    title: "Collapse and the taifa kingdoms",
    summary:
      "Civil war destroys the caliphate, and dozens of rival city-states take its place.",
    text: [
      "By the late 900s real power belonged to the chief minister al-Mansur, while the caliph Hisham II ruled in name only. When al-Mansur's son had himself named heir to the caliphate, Córdoba rose in revolt in 1009.",
      "Two decades of civil war followed. Medina Azahara was sacked, and in 1031 Córdoba's leading citizens abolished the caliphate. Seville, Granada, Toledo, Zaragoza, Valencia and others became separate kingdoms called taifas.",
    ],
    change:
      "The balance of power shifted north. Taifa rulers paid Christian kings tribute, yet competed to attract poets, scientists and architects. Politically weak, the taifas were culturally brilliant.",
    figures: [
      {
        name: "Al-Mansur",
        note: "known in Spanish as Almanzor, the minister who eclipsed the caliph",
      },
      {
        name: "Ibn Hazm",
        note: "a writer whose life was upended by the war",
        href: "/spain/culture#ibn-hazm",
      },
    ],
    photo: photos.aljaferia,
    caption:
      "The Aljafería in Zaragoza, the great surviving palace of a taifa king.",
  },
  {
    id: "almoravids-almohads",
    years: "1086–1212",
    title: "Almoravids and Almohads",
    summary:
      "Two reforming Berber empires from Morocco take over al-Andalus in turn.",
    text: [
      "When Alfonso VI of Castile captured Toledo in 1085, the alarmed taifas asked the Almoravids of Morocco for help. Their leader Yusuf ibn Tashfin defeated Alfonso at Sagrajas in 1086, then returned and annexed the taifas themselves.",
      "The Almohads replaced them in the mid-1100s and made Seville their capital in Spain. In 1212 an alliance of Christian kings defeated them at Las Navas de Tolosa. The great cities fell over the next few decades: Córdoba in 1236, Valencia in 1238 and Seville in 1248.",
    ],
    change:
      "Al-Andalus became part of empires ruled from Marrakesh. Early Almohad rulers ended the protected status of Jews and Christians, and many left. The same period produced Averroes and the Giralda.",
    figures: [
      { name: "Yusuf ibn Tashfin", note: "the Almoravid victor of Sagrajas" },
      {
        name: "Averroes",
        note: "philosopher, judge and court physician",
        href: "/spain/culture#averroes",
      },
      {
        name: "Maimonides",
        note: "the Jewish philosopher born in Córdoba, whose family left under Almohad rule",
      },
    ],
    photo: photos.giralda,
    caption: "Almohad brickwork on the Giralda, once the minaret of Seville.",
  },
  {
    id: "nasrids",
    years: "1238",
    title: "The Nasrid Kingdom of Granada",
    summary:
      "Muhammad I makes Granada his capital and founds the last Muslim kingdom in Spain.",
    text: [
      "Muhammad ibn al-Ahmar had been building a small state since 1232. In 1238 he entered Granada and began a new citadel on the hill opposite the old town: the Alhambra.",
      "He survived through diplomacy, becoming a vassal of Castile in 1246 and even sending troops to help it besiege Muslim Seville. His successors played Castile and Morocco against each other for more than two centuries.",
    ],
    change:
      "Muslim refugees from the conquered cities crowded into Granada, bringing their skills with them. The kingdom grew densely populated, intensely farmed and rich from silk.",
    figures: [
      { name: "Muhammad I", note: "founder of the Nasrid dynasty" },
      { name: "Yusuf I", note: "builder of the Comares tower" },
      { name: "Muhammad V", note: "patron of the Court of the Lions" },
    ],
    photo: photos.alcazaba,
    caption: "The Alcazaba, the oldest part of the Alhambra.",
  },
  {
    id: "fall-of-granada",
    years: "1492",
    title: "The fall of Granada",
    summary:
      "Boabdil surrenders the city to Ferdinand and Isabella, ending Muslim rule in Spain.",
    text: [
      "After a ten-year war and a long siege, Boabdil agreed terms in November 1491 and handed over the Alhambra on 2 January 1492. The treaty promised Granada's Muslims their faith, laws and property.",
      "The promise did not last. Forced conversions led to revolt in 1499, and Muslims in Castile soon had to convert or leave. The converts, known as Moriscos, were themselves expelled from Spain between 1609 and 1614.",
    ],
    change:
      "Nearly eight centuries of Muslim rule ended. In March 1492 Ferdinand and Isabella also ordered Spain's Jews to convert or leave. A society of three faiths was being forced into one.",
    figures: [
      {
        name: "Boabdil (Muhammad XII)",
        note: "the last sultan of Granada",
        href: "/spain/culture#boabdil",
      },
      {
        name: "Isabella I and Ferdinand II",
        note: "the monarchs of Castile and Aragon",
      },
    ],
    photo: photos.pradilla,
    caption:
      "Francisco Pradilla's The Surrender of Granada, painted in 1882, almost 400 years later.",
    aside: {
      kind: "Interpretation",
      text: "This story was long told as a “reconquest”. Many historians now use the word carefully, because it makes centuries of shifting alliances sound like a single plan.",
    },
  },
];
