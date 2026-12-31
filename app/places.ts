import type { StaticImageData } from "next/image";
import albaicin from "./photos/albaicin.jpg";
import alhambra from "./photos/alhambra.jpg";
import arrayanes from "./photos/arrayanes.jpg";
import medinaAzahara from "./photos/medina-azahara.jpg";
import mestalla from "./photos/mestalla.jpg";
import mezquita from "./photos/mezquita.jpg";

export type Photo = {
  image: StaticImageData;
  alt: string;
  artist: string;
  source: string;
  license: string;
  licenseUrl: string;
};

export type Place = {
  id: string;
  name: string;
  built: string;
  summary: string;
  // The first photo appears on the country page. All of them appear on the homepage.
  photos: [Photo, ...Photo[]];
};

export type City = {
  name: string;
  // Only for cities on the Muslim Spain part of the trip.
  muslimRule?: string;
  places: Place[];
};

export type Country = {
  name: string;
  href: string;
  cities: City[];
};

export const spain: Country = {
  name: "Spain",
  href: "/spain",
  cities: [
    {
      name: "Córdoba",
      muslimRule: "711–1236",
      places: [
        {
          id: "mezquita",
          name: "Mosque-Cathedral (Mezquita)",
          built: "Begun around 785",
          summary:
            "The great mosque of Muslim Córdoba, enlarged several times over two centuries. Inside is a forest of columns and red-and-white arches, with a cathedral built into the middle after the Christian conquest.",
          photos: [
            {
              image: mezquita,
              alt: "Rows of columns and red-and-white striped arches inside the Mezquita",
              artist: "Richard Mortel",
              source:
                "https://commons.wikimedia.org/wiki/File:Great_Mosque_of_Cordoba,_interior,_8th_-_10th_centuries_(38)_(29721130342).jpg",
              license: "CC BY 2.0",
              licenseUrl: "https://creativecommons.org/licenses/by/2.0",
            },
          ],
        },
        {
          id: "medina-azahara",
          name: "Medina Azahara",
          built: "10th century",
          summary:
            "The ruins of a palace-city just outside Córdoba, built for the caliph Abd al-Rahman III. It was sacked in the early 11th century, less than a hundred years after it was begun.",
          photos: [
            {
              image: medinaAzahara,
              alt: "The ruined arches of the great portico at Medina Azahara",
              artist: "Daniel Villafruela",
              source:
                "https://commons.wikimedia.org/wiki/File:C%C3%B3rdoba-Medinat_al-Zahra-Gran_p%C3%B3rtico_y_Plaza_de_armas-20110917.jpg",
              license: "CC BY-SA 4.0",
              licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
            },
          ],
        },
      ],
    },
    {
      name: "Granada",
      muslimRule: "711–1492",
      places: [
        {
          id: "alhambra",
          name: "Alhambra and Nasrid Palaces",
          built: "Mostly 13th–14th centuries",
          summary:
            "The hilltop palace-fortress of the Nasrids, who ruled the last Muslim kingdom in Spain. The palaces are known for their carved plaster, tilework and quiet courtyards with pools.",
          photos: [
            {
              image: arrayanes,
              alt: "The long reflecting pool of the Court of the Myrtles in the Alhambra",
              artist: "Tuxyso",
              source:
                "https://commons.wikimedia.org/wiki/File:Patio_de_los_Arrayanes_Alhambra_02_2014.jpg",
              license: "CC BY-SA 3.0",
              licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
            },
            {
              image: alhambra,
              alt: "The Alhambra on its wooded hill, with the snowy Sierra Nevada behind",
              artist: "Diego Delso",
              source:
                "https://commons.wikimedia.org/wiki/File:Granada_-_View_from_Mirador_de_San_Nicol%C3%A1s_-_02.jpg",
              license: "CC BY-SA 4.0",
              licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
            },
          ],
        },
        {
          id: "albaicin",
          name: "Albaicín",
          built: "Medieval quarter",
          summary:
            "The old Muslim quarter, on the hill facing the Alhambra. Its winding lanes and white houses keep much of the medieval street plan, and its lookouts have some of the best views of the palace.",
          photos: [
            {
              image: albaicin,
              alt: "The white houses and tiled roofs of the Albaicín covering a hillside",
              artist: "Bert K.",
              source:
                "https://commons.wikimedia.org/wiki/File:El_Albayz%C3%ADn_panorama_(2010).jpg",
              license: "CC BY 2.0",
              licenseUrl: "https://creativecommons.org/licenses/by/2.0",
            },
          ],
        },
      ],
    },
    {
      name: "Valencia",
      places: [
        {
          id: "mestalla",
          name: "Mestalla Stadium",
          built: "Opened in 1923",
          summary:
            "The home of Valencia CF for more than a century, known for its steep stands and loud crowds. The club plans to move to a new stadium in summer 2027, so 2026–27 is expected to be its last league season here.",
          photos: [
            {
              image: mestalla,
              alt: "A full Mestalla Stadium under a red and orange sunset before a match",
              artist: "Byxelized",
              source:
                "https://commons.wikimedia.org/wiki/File:Mestalla_Stadium_Valencia_vs_Villarreal_2026.7.jpg",
              license: "CC BY-SA 4.0",
              licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
            },
          ],
        },
      ],
    },
  ],
};

// Each country here gets a tab, and its photos appear on the homepage.
export const countries: Country[] = [spain];

export const gallery = countries.flatMap((country) =>
  country.cities.flatMap((city) =>
    city.places.flatMap((place) =>
      place.photos.map((photo) => ({ country, city, place, photo })),
    ),
  ),
);
