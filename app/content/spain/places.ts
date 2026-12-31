import { photos } from "../photos";
import type { Place } from "../types";
import { sources } from "./sources";

export const places: Place[] = [
  {
    slug: "mezquita",
    name: "Mosque-Cathedral (Mezquita)",
    city: "Córdoba",
    date: "Begun around 785",
    tagline:
      "Two centuries of mosque building, with a cathedral rising out of the middle.",
    hero: photos.mezquita,
    heroLayout: "wide",
    tone: "terracotta",
    background: [
      "Abd al-Rahman I began this mosque about 30 years after he took Córdoba. It served a young state that needed a place to gather, pray and see its ruler's authority made visible.",
      "As the city grew, so did the building. Each major ruler extended the prayer hall instead of replacing it, so walking through it is close to walking through the history of the dynasty.",
    ],
    builders: [
      "Abd al-Rahman I built the first hall. Abd al-Rahman II lengthened it in the 9th century, and al-Hakam II added the richest section, with a new mihrab, in the 960s.",
      "The last and largest extension came in the late 980s under al-Mansur, the minister who ruled in the caliph's name. The reasons were practical, since the city needed the space, but also political: each addition linked its patron to the founder.",
    ],
    design: [
      "The first builders reused Roman and Visigothic columns. These were too short for a tall hall, so they stacked two rows of arches, one above the other. Alternating brick and pale stone gave the arches their red and white stripes.",
      "More than 850 columns still stand. Around the mihrab, interlacing arches support ribbed domes, and glass mosaics carry verses from the Qur'an in gold. Arabic writers say the Byzantine emperor sent the mosaic pieces and a master to set them.",
    ],
    designPhotos: [photos.mihrab, photos.mezquitaCourt],
    figures: [
      {
        name: "Abd al-Rahman I",
        note: "began the mosque",
        href: "/spain/culture#abd-al-rahman-i",
      },
      {
        name: "Al-Hakam II",
        note: "added the mihrab and its mosaics",
        href: "/spain/culture#al-hakam-ii",
      },
      { name: "Al-Mansur", note: "ordered the final extension" },
      {
        name: "Charles V",
        note: "allowed the Renaissance cathedral to be built inside",
      },
    ],
    role: [
      "This was the main congregational mosque of al-Andalus. It was a place for prayer, but also for teaching, legal judgments and public announcements. Its scale told visitors that Córdoba ranked with the great cities of the Islamic world.",
    ],
    changes: [
      { when: "785", what: "Abd al-Rahman I begins the first prayer hall." },
      { when: "960s", what: "Al-Hakam II extends it south and builds the mihrab." },
      { when: "980s", what: "Al-Mansur widens the building to the east." },
      {
        when: "1236",
        what: "Ferdinand III takes Córdoba, and the mosque is consecrated as a cathedral.",
      },
      {
        when: "1523",
        what: "Work starts on a Renaissance nave in the center of the hall.",
      },
      { when: "1984", what: "UNESCO lists it as a World Heritage Site." },
    ],
    remains: [
      "Most of the Islamic prayer hall survives, along with the mihrab and the courtyard. The old minaret is encased inside the bell tower. The building is still the working cathedral of Córdoba.",
    ],
    remainsPhoto: photos.mezquitaChoir,
    aside: {
      kind: "Debated",
      text: "Medieval writers say the mosque replaced a church of San Vicente that Muslims and Christians had shared. Archaeologists have found earlier remains beneath the floor but disagree about what they were. Charles V's famous complaint that the cathedral “destroyed something unique” is also hard to trace to a source from his time.",
    },
    travel: {
      why: "To stand among the arches and see a mosque and a cathedral in one room.",
      goodToKnow: [
        "It is an active cathedral, so opening hours change around services.",
        "The bell tower usually needs its own timed ticket.",
      ],
    },
    sources: [
      sources.unescoCordoba,
      sources.metUmayyad,
      sources.wikiMezquita,
    ],
  },
  {
    slug: "medina-azahara",
    name: "Medina Azahara",
    city: "Córdoba",
    date: "Begun around 936",
    tagline:
      "A caliph's dream city that lived for about 70 years and then vanished underground.",
    hero: photos.medinaAzahara,
    heroLayout: "wide",
    tone: "olive",
    background: [
      "Seven years after declaring himself caliph, Abd al-Rahman III began a new city a few miles west of Córdoba. It held palaces, offices, a mosque, a mint, gardens, workshops and homes.",
      "It was a capital built from nothing, on a hillside chosen so that visitors would see it from far across the plain.",
    ],
    builders: [
      "Abd al-Rahman III ordered the city, and his son, the future al-Hakam II, is said to have overseen much of the work. A caliph was expected to found a city. Rivals in Baghdad and North Africa had done the same.",
      "Ambassadors were led through gates, ramps and courtyards before they reached the throne hall. The route was part of the message.",
    ],
    design: [
      "The city steps down the hill in three terraces, with the caliph's residence on top, government buildings and gardens below, and the town at the bottom. It covered about 112 hectares, roughly 275 acres.",
      "The reception hall of Abd al-Rahman III, finished in the 950s, was lined with carved stone panels showing branching trees and leaves. Builders repaired and extended an old Roman aqueduct to bring water from the hills.",
    ],
    designPhotos: [photos.medinaDecor, photos.medinaUpper],
    figures: [
      {
        name: "Abd al-Rahman III",
        note: "founded the city",
        href: "/spain/culture#abd-al-rahman-iii",
      },
      {
        name: "Al-Hakam II",
        note: "supervised the work and later ruled from here",
        href: "/spain/culture#al-hakam-ii",
      },
      {
        name: "Ricardo Velázquez Bosco",
        note: "the architect who began excavating it in 1911",
      },
    ],
    role: [
      "For a few decades this was the center of government in al-Andalus. Its workshops made ivory, textiles, coins and glazed ceramics that carried the caliph's name abroad, often as diplomatic gifts.",
    ],
    changes: [
      { when: "936", what: "Work begins, according to Arabic chroniclers." },
      { when: "950s", what: "The great reception hall is completed." },
      {
        when: "980s",
        what: "Al-Mansur moves the government to his own new palace-city.",
      },
      {
        when: "About 1010",
        what: "The city is sacked during the civil war that ends the caliphate.",
      },
      {
        when: "1911",
        what: "Excavation begins after centuries of use as a stone quarry.",
      },
      { when: "2018", what: "UNESCO adds it to the World Heritage List." },
    ],
    remains: [
      "Only around a tenth has been excavated, mostly the palace area. You can see the great portico, the reception hall, houses, gardens and the outline of the mosque. The rest is still under the fields.",
    ],
    remainsPhoto: photos.medinaView,
    aside: {
      kind: "Legend",
      text: "A popular story says the caliph named the city after a favorite concubine called al-Zahra. The name also simply means “the shining city”, and there is no evidence from the time for the romance.",
    },
    travel: {
      why: "To walk through a lost capital that is still mostly buried.",
      goodToKnow: [
        "Start at the museum. A shuttle bus runs from there to the ruins.",
        "There is little shade, so mornings are best in summer.",
      ],
    },
    sources: [sources.unescoMedina, sources.metUmayyad, sources.wikiMedina],
  },
  {
    slug: "alhambra",
    name: "Alhambra and Nasrid Palaces",
    city: "Granada",
    date: "Begun in 1238",
    tagline:
      "The palace-city of Spain's last Muslim dynasty, where the walls themselves speak in verse.",
    hero: photos.alhambra,
    heroLayout: "wide",
    tone: "sand",
    background: [
      "There was a fort on this hill by the 9th century. The Alhambra we know began in 1238, when Muhammad I chose the site for his new capital.",
      "Its name comes from the Arabic for “the red one”, usually explained by the color of its walls. Inside them was a complete royal town, with palaces, mosques, baths, workshops and houses.",
    ],
    builders: [
      "Muhammad I started the fortress and brought water to the hill. The famous palaces are mostly from the 1300s. Yusuf I built the Comares tower and throne hall, and Muhammad V completed that palace and created the Court of the Lions.",
      "The Nasrids ruled a small kingdom under constant pressure. The palaces projected confidence to visitors and gave the court a private world of shade and water.",
    ],
    design: [
      "Plain outer walls hide the interiors. Inside, rooms open onto courtyards, and decoration climbs in layers: tile at the base, then carved plaster, then wood or honeycomb vaulting called muqarnas.",
      "The materials are humble, mainly brick, plaster, wood and tile. The effect comes from pattern, light and writing. Poems by court poets such as Ibn Zamrak run across the walls, along with the Nasrid motto, “There is no victor but God.”",
    ],
    designPhotos: [photos.lions, photos.twoSisters],
    figures: [
      { name: "Muhammad I", note: "founded the Alhambra" },
      { name: "Yusuf I", note: "built the Comares tower" },
      { name: "Muhammad V", note: "built the Court of the Lions" },
      {
        name: "Ibn Zamrak",
        note: "the poet and minister whose verses are carved on its walls",
      },
      {
        name: "Boabdil",
        note: "surrendered it in 1492",
        href: "/spain/culture#boabdil",
      },
    ],
    role: [
      "The Alhambra was the political heart of the emirate and a city apart from the one below. It was also a statement. While other Muslim cities in Spain had fallen, Granada still had a court of poets, scientists and builders.",
    ],
    changes: [
      { when: "1238", what: "Muhammad I begins building." },
      {
        when: "1300s",
        what: "Yusuf I and Muhammad V create the great palaces.",
      },
      { when: "1492", what: "Ferdinand and Isabella take possession." },
      {
        when: "1527",
        what: "Work begins on a Renaissance palace for Charles V.",
      },
      {
        when: "1812",
        what: "Retreating French troops blow up several of the towers.",
      },
      {
        when: "1832",
        what: "Washington Irving publishes Tales of the Alhambra, and travelers follow.",
      },
    ],
    remains: [
      "The Alcazaba, the Comares Palace, the Palace of the Lions and much of the walls survive, though centuries of repair have shaped what we see. It is one of the most complete medieval Islamic palaces anywhere.",
    ],
    remainsPhoto: photos.arrayanes,
    aside: {
      kind: "Legend",
      text: "Guides point to rust-red stains in the fountain of the Hall of the Abencerrajes as the blood of a noble family murdered there. The stains are usually explained as iron in the marble.",
    },
    travel: {
      why: "To see the Court of the Lions and read a palace like a poem.",
      goodToKnow: [
        "Tickets sell out, so book well ahead.",
        "Entry to the Nasrid Palaces is at a fixed time printed on the ticket.",
      ],
    },
    sources: [
      sources.unescoGranada,
      sources.metNasrid,
      sources.wikiAlhambra,
    ],
  },
  {
    slug: "albaicin",
    name: "Albaicín",
    city: "Granada",
    date: "Shaped from the 11th century",
    tagline:
      "Granada's old Muslim quarter, a hillside of white walls, cisterns and hidden gardens.",
    hero: photos.albaicin,
    heroLayout: "wide",
    tone: "charcoal",
    background: [
      "This hill was settled long before the Alhambra's palaces existed. In the early 1000s, as the caliphate fell apart, the Zirid dynasty moved the region's capital here and fortified the hilltop.",
      "Under the Nasrids it became a crowded quarter of homes, workshops, baths and mosques, swelled by refugees from cities the Christian kingdoms had taken.",
    ],
    builders: [
      "No single patron designed the Albaicín. The Zirids built walls and a citadel. Families, craftspeople and neighborhood mosques filled in the rest over centuries.",
      "The steep hill offered defense, and channels brought in the water that made dense living possible.",
    ],
    design: [
      "Lanes bend and narrow, which slows the sun and the wind. Houses show the street a plain wall and keep their beauty for the courtyard inside.",
      "Water came from the Aynadamar channel and was stored in public cisterns called aljibes, many of which survive. The carmen, a house with a walled garden, became typical of the quarter later, when plots were joined together.",
    ],
    designPhotos: [photos.casaZafra, photos.albaicinStreet],
    figures: [
      { name: "Zawi ibn Ziri", note: "founder of the Zirid kingdom of Granada" },
      {
        name: "Badis ibn Habus",
        note: "the Zirid king who strengthened the citadel",
      },
      {
        name: "Boabdil",
        note: "held this quarter while fighting his own family for the throne",
        href: "/spain/culture#boabdil",
      },
    ],
    role: [
      "If the Alhambra shows how the court lived, the Albaicín shows the city. Weavers, potters and merchants lived here, and each small neighborhood was organized around its mosque, cistern and bath.",
    ],
    changes: [
      { when: "Early 1000s", what: "The Zirids make Granada their capital." },
      {
        when: "1200s–1400s",
        what: "The quarter grows as refugees arrive from the north and west.",
      },
      {
        when: "1499",
        what: "Forced baptisms spark an uprising in the Albaicín.",
      },
      {
        when: "1568–1571",
        what: "The Morisco revolt is crushed. Most Moriscos are expelled from Granada, and much of the quarter empties.",
      },
      {
        when: "1994",
        what: "UNESCO adds the Albaicín to the Alhambra's World Heritage listing.",
      },
    ],
    remains: [
      "The medieval street pattern, stretches of Zirid wall, cisterns, bathhouses and a few Nasrid homes survive. Many churches stand on the sites of mosques. People still live here, which is part of what makes it special.",
    ],
    remainsPhoto: photos.albaicinWalls,
    aside: {
      kind: "Debated",
      text: "The name is often said to come from refugees from the town of Baeza. Another theory links it to an Arabic phrase meaning a falconers' quarter. Historians have not settled it.",
    },
    travel: {
      why: "To get lost in the lanes and watch the sun set on the Alhambra.",
      goodToKnow: [
        "The streets are steep and cobbled, so bring good shoes.",
        "The San Nicolás viewpoint is busiest at sunset.",
      ],
    },
    sources: [sources.unescoGranada, sources.wikiAlbaicin],
  },
  {
    slug: "generalife",
    name: "Generalife Gardens",
    city: "Granada",
    date: "Late 13th century",
    tagline:
      "The sultans' country estate, where water is the main building material.",
    hero: photos.generalife,
    heroLayout: "wide",
    tone: "olive",
    background: [
      "The Generalife stands on the slope above the Alhambra, a short walk from the palaces but outside the business of court. It was a summer retreat and also a working farm.",
      "Its orchards and vegetable plots fed the royal household, and some of the same terraces are still cultivated.",
    ],
    builders: [
      "The estate was probably begun under Muhammad II, who ruled from 1273 to 1302. Muhammad III decorated it, and an inscription records that Ismail I renewed it in 1319.",
      "It gave the sultans somewhere cooler and quieter, and it showed mastery of a dry landscape. A garden like this on a hill was a display of engineering as well as taste.",
    ],
    design: [
      "The main courtyard is long and narrow, with a water channel down the middle and planting on either side. The channel is part of the Acequia Real, the royal canal that carried water from the Darro river to the whole hill.",
      "Higher up, a stairway carries running water in its handrails. The arching jets in the main court look timeless, but they are a modern addition. The medieval water was quieter.",
    ],
    designPhotos: [photos.waterStair, photos.generalifeView],
    figures: [
      { name: "Muhammad II", note: "the likely founder" },
      { name: "Muhammad III", note: "expanded and decorated the palace" },
      { name: "Ismail I", note: "renewed it in 1319" },
    ],
    role: [
      "Gardens in Islamic culture could recall the Qur'an's descriptions of paradise. They were also places to eat, talk, hear poetry and grow food. The Generalife was all of these at once.",
    ],
    changes: [
      { when: "Late 1200s", what: "The estate is laid out." },
      { when: "1319", what: "Ismail I renews the palace." },
      {
        when: "1494",
        what: "The Catholic Monarchs add an upper floor to the north pavilion.",
      },
      {
        when: "1958",
        what: "A fire leads to excavations that uncover the original garden beds.",
      },
      {
        when: "1984",
        what: "UNESCO lists it together with the Alhambra.",
      },
    ],
    remains: [
      "The courtyards, pavilions, water stairway and kitchen gardens survive. Much of the ornamental planting, including the lower gardens, dates from the 20th century.",
    ],
    remainsPhoto: photos.huerta,
    aside: {
      kind: "Interpretation",
      text: "The name is often translated as “garden of the architect”, with God as the architect. Other readings are possible, and scholars still discuss what the Arabic originally meant.",
    },
    travel: {
      why: "To sit by the water channel and hear what the sultans heard.",
      goodToKnow: [
        "It is included in the general Alhambra ticket.",
        "Allow time to walk between the palaces and the gardens.",
      ],
    },
    sources: [
      sources.unescoGranada,
      sources.metNasrid,
      sources.wikiGeneralife,
    ],
  },
  {
    slug: "real-alcazar",
    name: "Real Alcázar",
    city: "Seville",
    date: "Main palace built in the 1360s",
    tagline:
      "A Christian king's palace, made by craftsmen working in the Islamic tradition.",
    hero: photos.alcazarA,
    heroLayout: "wide",
    tone: "terracotta",
    background: [
      "The Alcázar is many palaces in one. Muslim governors, taifa kings and Almohad caliphs all built here before Ferdinand III of Castile took Seville in 1248.",
      "Its most celebrated part came afterward. In the 1360s King Pedro I of Castile ordered a new palace that looks, at first glance, as if it belonged to a sultan.",
    ],
    builders: [
      "Pedro I built the palace at the center of today's complex. He employed artisans from Seville, Toledo and Nasrid Granada, whose ruler Muhammad V was his ally.",
      "He was not copying a defeated enemy. By then this was the shared language of luxury in Spain, used by Muslim, Jewish and Christian patrons alike.",
    ],
    design: [
      "Rooms open around the Patio de las Doncellas, with lobed arches, tiled walls and a sunken garden. Kufic script on the facade repeats the Nasrid motto, “There is no victor but God,” beside a Gothic inscription naming Pedro.",
      "This blend is called Mudéjar. The gilded dome of the Hall of the Ambassadors was added in 1427, and the upper gallery of the courtyard is Renaissance work from the 1500s.",
    ],
    designPhotos: [photos.doncellas, photos.alcazarCeiling],
    figures: [
      {
        name: "Al-Mutamid",
        note: "the 11th-century poet-king who ruled Seville from here",
      },
      { name: "Alfonso X", note: "added a Gothic palace in the 13th century" },
      { name: "Pedro I", note: "built the Mudéjar palace" },
      {
        name: "Charles V",
        note: "married Isabella of Portugal here in 1526",
      },
    ],
    role: [
      "The Alcázar was a seat of government under both Muslim and Christian rulers. After 1503 the House of Trade, which controlled Spanish traffic with the Americas, met within its walls.",
    ],
    changes: [
      { when: "1000s", what: "Taifa kings of Seville expand the fortress." },
      { when: "1100s", what: "The Almohads rebuild it around new courtyards." },
      { when: "1248", what: "Seville passes to Ferdinand III of Castile." },
      { when: "1364", what: "Pedro I begins his palace." },
      {
        when: "1500s",
        what: "Renaissance galleries and gardens are added.",
      },
      {
        when: "1987",
        what: "UNESCO lists it with the cathedral and the Archive of the Indies.",
      },
    ],
    remains: [
      "One Almohad courtyard, the Patio del Yeso, survives in part, along with the Gothic rooms, Pedro's palace and large gardens. The upper floor is still an official residence of the Spanish royal family.",
    ],
    remainsPhoto: photos.alcazarYeso,
    aside: {
      kind: "Debated",
      text: "The first fortress is traditionally dated to 913–914. Archaeologists who have studied the oldest surviving walls argue that they were built later, after the caliphate fell.",
    },
    travel: {
      why: "To see how Islamic art outlived Islamic rule.",
      goodToKnow: [
        "Book a time slot in advance, especially in spring.",
        "The royal apartments upstairs need a separate ticket.",
      ],
    },
    sources: [sources.unescoSeville, sources.wikiAlcazar],
  },
  {
    slug: "giralda",
    name: "Giralda",
    city: "Seville",
    date: "1184–1198",
    tagline:
      "An Almohad minaret that became a cathedral bell tower and the symbol of a city.",
    hero: photos.giraldaD,
    heroLayout: "tall",
    tone: "sand",
    background: [
      "In the 12th century Seville was the Almohad capital in Spain. The caliph Abu Yaqub Yusuf gave it a new great mosque, and in 1184 he ordered a minaret to stand beside it.",
      "He died that same year on campaign. His son Yaqub al-Mansur saw the tower completed in 1198.",
    ],
    builders: [
      "The architect Ahmad ibn Baso began the work, using stone at the base that included reused Roman blocks. Ali al-Ghumari continued it in brick.",
      "A minaret carried the call to prayer, but this one was also a landmark for an empire. It belongs to the same family as the Kutubiyya in Marrakesh and the unfinished Hassan Tower in Rabat.",
    ],
    design: [
      "The shaft is really two towers, one inside the other. Between them, a series of ramps climbs to the top instead of stairs, gentle enough to ride up on horseback.",
      "Outside, brick lattice panels known as sebka give the massive walls a woven look. The upper section, with its bells, was designed by Hernán Ruiz the Younger and built between 1558 and 1568.",
    ],
    designPhotos: [photos.giralda, photos.giraldaC],
    figures: [
      { name: "Abu Yaqub Yusuf", note: "the caliph who ordered the minaret" },
      { name: "Yaqub al-Mansur", note: "the caliph who completed it" },
      { name: "Ahmad ibn Baso", note: "the first architect" },
      { name: "Hernán Ruiz the Younger", note: "designer of the belfry" },
    ],
    role: [
      "The mosque and minaret made Seville a true imperial capital. After 1248 the tower took on a second life, calling Christians to church, and its outline was echoed in bell towers across the region.",
    ],
    changes: [
      { when: "1184", what: "The minaret is begun." },
      { when: "1198", what: "It is finished and crowned with gilded spheres." },
      { when: "1248", what: "Seville falls, and the mosque becomes a cathedral." },
      {
        when: "1300s",
        what: "An earthquake brings down the spheres.",
      },
      {
        when: "1400s",
        what: "The mosque is replaced by the Gothic cathedral, but the tower is kept.",
      },
      {
        when: "1568",
        what: "The belfry is finished and topped with a turning bronze figure.",
      },
    ],
    remains: [
      "The Almohad shaft is largely intact, and so is the mosque's courtyard, now the Patio de los Naranjos. The name Giralda comes from the weathervane, since girar means “to turn”.",
    ],
    remainsPhoto: photos.giraldaView,
    aside: {
      kind: "Legend",
      text: "A Castilian chronicle says Seville's Muslims wanted to demolish the minaret before surrendering, and that the future Alfonso X swore to punish them if a single brick was removed. It is a good story, but one told by the victors.",
    },
    travel: {
      why: "To climb the ramps of a minaret and come out among church bells.",
      goodToKnow: [
        "Entry is normally included with the cathedral ticket.",
        "The climb is by ramp, with a few steps at the top.",
      ],
    },
    sources: [
      sources.unescoSeville,
      sources.metAlmohad,
      sources.giralda,
      sources.wikiGiralda,
    ],
  },
];
