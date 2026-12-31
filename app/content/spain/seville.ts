import { photos } from "../photos";
import { placeDetails } from "../scenes";
import type { Destination } from "../types";
import { findPlace } from "./find";
import { sources } from "./sources";

export const seville: Destination = {
  slug: "seville",
  name: "Seville",
  line: "Golden evenings, painted tiles and a city that stays up late.",
  hero: {
    id: "plaza-de-espana",
    photo: photos.plazaEspana,
    title: "A square built to embrace you",
    place: "Plaza de España",
    text: [
      "It looks ancient, but it opened for the Ibero-American Exposition of 1929. The architect Aníbal González mixed Renaissance towers with Moorish-inspired brick and tile.",
      "The half circle was meant to suggest Spain opening its arms to its former colonies in the Americas. Painted tile alcoves along the wall represent Spain's provinces, and visitors still hunt for their own.",
    ],
  },
  scenes: [
    {
      id: "real-alcazar",
      photo: photos.doncellas,
      title: "A Christian king's Islamic palace",
      place: "Real Alcázar",
      text: [
        "You could mistake this for the home of a sultan. In fact the Christian king Pedro I built it in the 1360s, with craftsmen from Seville, Toledo and Muslim Granada.",
        "He was not copying an enemy. This was simply what luxury looked like in medieval Spain, whichever faith you belonged to.",
      ],
      ...placeDetails(findPlace("real-alcazar")),
    },
    {
      id: "flamenco",
      photo: photos.flamenco,
      title: "It starts with the hands",
      place: "A flamenco dancer in Seville",
      text: [
        "Flamenco grew up in the poorer quarters of Andalusia, shaped above all by its Roma communities and by music from many directions. Triana, across the river, was one of its cradles.",
        "Nobody can say exactly when it began. Written evidence appears only in the 18th and 19th centuries, long after the songs were being sung.",
      ],
    },
    {
      id: "giralda",
      photo: photos.giraldaD,
      title: "The minaret that learned to ring",
      place: "The Giralda",
      text: [
        "Most of this tower was built in the 12th century to call Muslims to prayer. When Seville changed hands, the mosque was replaced by a cathedral, but the minaret was too beautiful to lose.",
        "Christians added bells on top in the 1500s. There are ramps inside instead of stairs, so you could ride up on a horse.",
      ],
      ...placeDetails(findPlace("giralda")),
    },
    {
      id: "gilded-ceiling",
      photo: photos.alcazarCeiling,
      title: "Never forget to look up",
      place: "Real Alcázar",
      text: [
        "The Alcázar's builders worked in layers: tiles where you might lean, carved plaster where you might look, and gold where only light could reach.",
        "Arabic inscriptions run through these rooms. On the palace front, the motto of Granada's Muslim rulers, “There is no victor but God,” appears beside the name of a Christian king.",
      ],
    },
    {
      id: "feria",
      photo: photos.feria,
      title: "A city of paper lanterns",
      place: "The April Fair",
      text: [
        "Each spring Seville builds a second city out of striped tents and lanterns. For a week people dance sevillanas, drink sherry with lemon soda and go to bed around breakfast.",
        "It began in 1847 as a livestock fair. The cattle left long ago, but the horses, and the party, stayed.",
      ],
    },
    {
      id: "pilatos",
      photo: photos.pilatos,
      title: "The house with the wrong name",
      place: "Casa de Pilatos",
      text: [
        "Roman statues, Italian marble and Andalusian tiles share this 16th-century courtyard. Its owner had traveled to Jerusalem and came home full of ideas.",
        "People later said he had copied the house of Pontius Pilate, and the name stuck. It is a good story, but the palace looks far more like Seville than Jerusalem.",
      ],
    },
    {
      id: "torre-del-oro",
      photo: photos.torreOro,
      title: "The tower of gold, without the gold",
      place: "Torre del Oro",
      text: [
        "The Almohads built this watchtower around 1220 to guard the port. A heavy chain is said to have stretched from here across the river to stop enemy ships.",
        "Nobody is sure where the name comes from. Some say treasure was stored inside, others that the tower shone gold on the water. At sunset, you can choose for yourself.",
      ],
    },
    {
      id: "gazpacho",
      photo: photos.gazpacho,
      title: "A salad you can drink",
      place: "Gazpacho",
      text: [
        "Tomato, cucumber, pepper, garlic, olive oil and vinegar, served ice cold. In summer many families keep a jug in the refrigerator and drink it by the glass.",
        "It began as field workers' food: stale bread, oil and vinegar pounded together. The tomatoes arrived later, by way of the Americas and, very likely, this city's port.",
      ],
    },
    {
      id: "sebka",
      photo: photos.giralda,
      title: "Brick, woven like cloth",
      place: "Detail of the Giralda",
      text: [
        "Step close and the great tower turns delicate. The diamond pattern is called sebka, a net of small interlocking arches made entirely of brick.",
        "Its cousins stand across the sea, on the Kutubiyya in Marrakesh and the Hassan Tower in Rabat. In the 1100s all three cities belonged to the same empire.",
      ],
    },
    {
      id: "triana",
      photo: photos.trianaC,
      title: "The other side of the river",
      place: "Triana from the Guadalquivir",
      text: [
        "Triana has always been its own place, home to sailors, potters and flamenco singers. Its kilns made the tiles that cover half of Seville.",
        "The river in front of it once carried the treasure of the Americas. From 1503 all of Spain's trade with the New World had to pass through this port.",
      ],
    },
    {
      id: "parasol",
      photo: photos.parasol,
      title: "Mushrooms over a Roman street",
      place: "Metropol Parasol",
      text: [
        "Locals call it Las Setas, the mushrooms. Finished in 2011 and designed by Jürgen Mayer, it is one of the largest timber structures in the world.",
        "Builders planning a parking garage here found Roman houses and mosaics instead. They are now a museum in the basement, underneath a market, underneath a walkway in the sky.",
      ],
    },
    {
      id: "cathedral-vaults",
      photo: photos.cathedralVault,
      title: "“They will think we were mad”",
      place: "Seville Cathedral",
      text: [
        "Seville's cathedral is one of the largest Gothic churches ever built. It stands where the great mosque stood and kept roughly the same enormous footprint.",
        "The churchmen who ordered it are supposed to have said: let us build a church so great that those who see it will think we were mad. The quote may be legend. The size is not.",
      ],
    },
    {
      id: "carriage",
      photo: photos.feriaB,
      title: "Dressed for the ride",
      place: "The April Fair",
      text: [
        "By day the fair belongs to horses and carriages, polished and paraded between the tents. Riders wear short jackets and flat hats, and women wear the ruffled dresses known as trajes de flamenca.",
        "Most tents are private, run by families, clubs and companies. The trick is to know someone, or to find one of the public ones.",
      ],
    },
    {
      id: "plaster-courtyard",
      photo: photos.alcazarYeso,
      title: "The oldest corner",
      place: "Patio del Yeso, Real Alcázar",
      text: [
        "Before King Pedro there were the Almohads, and this wall is a rare piece of their palace. The openwork above the arches lets light and air pass through solid masonry.",
        "It spent centuries hidden behind later walls and was rediscovered only in modern times.",
      ],
    },
    {
      id: "canal",
      photo: photos.plazaEspanaC,
      title: "A palace with its own river",
      place: "Plaza de España",
      text: [
        "You can rent a rowboat on the canal that curves around the square, under four bridges that stand for the old kingdoms of Spain.",
        "If it all feels like a film set, it has been one. The square appears as the city of Theed on the planet Naboo in Star Wars: Attack of the Clones.",
      ],
    },
    {
      id: "duet",
      photo: photos.flamencoC,
      title: "Song comes first",
      place: "On a flamenco stage",
      text: [
        "Visitors watch the dancer, but many flamenco lovers will tell you the heart of it is the voice. The singer leads, the guitar answers, and the dancer turns the words into movement.",
        "When everything catches fire at once, people say the duende has arrived. There is no good translation. UNESCO recognized flamenco in 2010.",
      ],
    },
    {
      id: "alcazar-gardens",
      photo: photos.alcazarGarden,
      title: "A garden with many gardeners",
      place: "Gardens of the Real Alcázar",
      text: [
        "Palms, hedges, orange trees and tiled benches fill the grounds behind the palace. Muslim orchards came first, then Renaissance fountains, then a romantic English-style garden.",
        "Peacocks wander between them. The gardens also played the Water Gardens of Dorne in Game of Thrones.",
      ],
    },
    {
      id: "from-the-top",
      photo: photos.giraldaView,
      title: "The view from the last ramp",
      place: "Looking down from the Giralda",
      text: [
        "From the bell chamber the old city spreads out in white walls and terracotta roofs. The green patch beyond the domes is the garden of the Real Alcázar.",
        "Eight centuries ago the man who climbed up here five times a day would have seen a different skyline, but the same river plain, and the same light.",
      ],
    },
    {
      id: "triana-bridge",
      photo: photos.triana,
      title: "One bridge at last",
      place: "Triana Bridge at night",
      text: [
        "For centuries the only way across to Triana was a line of boats tied together, first set up under the Almohads in 1171. Floods regularly carried it away.",
        "A permanent iron bridge finally opened in 1852. People from Triana still talk about crossing it as “going to Seville”.",
      ],
    },
  ],
  sources: [
    sources.unescoSeville,
    sources.metAlmohad,
    sources.wikiAlcazar,
    sources.wikiGiralda,
    sources.giralda,
    sources.torreOro,
  ],
};
