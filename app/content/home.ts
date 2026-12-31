import { photos } from "./photos";
import type { Photo } from "./types";

type Feature = {
  title: string;
  text: string;
  href: string;
  link: string;
  photo: Photo;
};

export const discoveries: Feature[] = [
  {
    title: "The capital that disappeared",
    text: "Medina Azahara was the seat of a caliph. About 70 years after it was begun it lay in ruins, and only around a tenth has been excavated.",
    href: "/spain/medina-azahara",
    link: "Visit the buried city",
    photo: photos.medinaView,
  },
  {
    title: "A tower you could climb on horseback",
    text: "Inside Seville's Giralda there are ramps where you would expect stairs, wide enough for a rider.",
    href: "/spain/giralda",
    link: "Climb the Giralda",
    photo: photos.giralda,
  },
  {
    title: "A court that still meets about water",
    text: "On Thursdays in Valencia, farmers settle irrigation disputes in public, in a tradition UNESCO traces to al-Andalus.",
    href: "/spain/valencia#water-tribunal",
    link: "Sit in on the tribunal",
    photo: photos.tribunal,
  },
];

export const stories: Feature[] = [
  {
    title: "The singer who changed Córdoba",
    text: "Ziryab arrived in 822 and became the star of the court. What he really did, and what legend added later, are two different stories.",
    href: "/spain/culture#music",
    link: "Read about music in al-Andalus",
    photo: photos.bayad,
  },
  {
    title: "A year of work, burned in a night",
    text: "Every March, Valencia fills its streets with giant sculptures and then sets fire to nearly all of them.",
    href: "/spain/valencia#fallas",
    link: "See Fallas",
    photo: photos.crema,
  },
];
