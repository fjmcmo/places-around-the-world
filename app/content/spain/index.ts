import type { Country } from "../types";
import { places } from "./places";

export const spain: Country = {
  name: "Spain",
  href: "/spain",
  sections: [
    { name: "Introduction", href: "/spain" },
    { name: "Places", href: "/spain#places" },
    { name: "Architecture", href: "/spain/architecture" },
    { name: "Culture and people", href: "/spain/culture" },
    { name: "Valencia", href: "/spain/valencia" },
  ],
  places,
};
