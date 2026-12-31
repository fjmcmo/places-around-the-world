import type { Country } from "../types";
import { cordoba } from "./cordoba";
import { granada } from "./granada";
import { seville } from "./seville";
import { valencia } from "./valencia";

export const spain: Country = {
  name: "Spain",
  href: "/spain",
  destinations: [cordoba, granada, seville, valencia],
  themes: [
    { name: "Al-Andalus", href: "/spain/history" },
    { name: "Architecture", href: "/spain/architecture" },
    { name: "People and culture", href: "/spain/culture" },
  ],
};
