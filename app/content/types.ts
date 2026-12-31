import type { StaticImageData } from "next/image";

export type Photo = {
  image: StaticImageData;
  alt: string;
  artist: string;
  source: string;
  license: string;
  licenseUrl: string;
};

// Marks anything that is not settled historical fact.
export type Aside = {
  kind: "Legend" | "Debated" | "Interpretation";
  text: string;
};

export type Source = { title: string; publisher: string; url: string };

export type Figure = { name: string; note: string; href?: string };

export type TimelineEvent = {
  id: string;
  years: string;
  title: string;
  summary: string;
  text: string[];
  figures?: Figure[];
  change: string;
  photo?: Photo;
  caption?: string;
  aside?: Aside;
};

export type Story = {
  id: string;
  title: string;
  text: string[];
  photo: Photo;
  caption?: string;
  aside?: Aside;
};

export type Person = {
  id: string;
  name: string;
  dates: string;
  role: string;
  biography: string;
  significance: string;
  places: { name: string; href: string }[];
  photo: Photo;
  caption: string;
  aside?: Aside;
};

export type TravelNotes = {
  // Why it is on the list. Shown on the homepage.
  why: string;
  goodToKnow: string[];
  // Fill these in after the trip.
  visited?: string;
  notes?: string[];
};

export type Place = {
  slug: string;
  name: string;
  city: string;
  date: string;
  background: string[];
  builders: string[];
  design: string[];
  figures: Figure[];
  role: string[];
  changes: { when: string; what: string }[];
  remains: string[];
  aside: Aside;
  travel: TravelNotes;
};

// A photo and the story behind it. This is the building block of every page.
export type Scene = {
  id: string;
  photo: Photo;
  title: string;
  // Shown above the title when the photo is open, such as "Granada".
  place?: string;
  // Aim for 40 to 80 words in total. Longer writing belongs in "more".
  text: string[];
  aside?: Aside;
  // A link to another page, shown under the text.
  link?: { label: string; href: string };
  // Optional sections, closed until someone opens them.
  more?: Detail[];
};

export type Detail = {
  title: string;
  text?: string[];
  rows?: { label: string; text: string; href?: string }[];
};

export type Destination = {
  slug: string;
  name: string;
  line: string;
  hero: Scene;
  scenes: Scene[];
  sources: Source[];
};

export type Country = {
  name: string;
  href: string;
  destinations: Destination[];
  // Photo collections about the whole country.
  themes: { name: string; href: string }[];
};
