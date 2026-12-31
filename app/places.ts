export type Place = {
  name: string;
  built: string;
  description: string;
};

export type City = {
  name: string;
  muslimRule: string;
  places: Place[];
};

// Add a place by adding an entry to its city's `places` list.
export const cities: City[] = [
  {
    name: "Córdoba",
    muslimRule: "711–1236",
    places: [
      {
        name: "Mosque-Cathedral (Mezquita)",
        built: "Begun around 785",
        description:
          "A forest of red-and-white arches, with a cathedral later built into the middle.",
      },
      {
        name: "Medina Azahara",
        built: "10th century",
        description:
          "The ruins of a caliph's palace-city, just outside town.",
      },
    ],
  },
  {
    name: "Toledo",
    muslimRule: "c. 711–1085",
    places: [
      {
        name: "Mosque of Cristo de la Luz",
        built: "999",
        description:
          "A small mosque, later turned into a church, and the city's best surviving building from the Muslim period.",
      },
    ],
  },
  {
    name: "Granada",
    muslimRule: "711–1492",
    places: [
      {
        name: "Alhambra and Nasrid Palaces",
        built: "Mostly 13th–14th centuries",
        description:
          "The hilltop palace-fortress of the last Muslim kingdom in Spain.",
      },
      {
        name: "Albaicín",
        built: "Medieval quarter",
        description:
          "The old Muslim quarter, with winding lanes and views of the Alhambra.",
      },
    ],
  },
];
