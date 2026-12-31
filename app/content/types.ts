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

// A proportional segment on the bar above a timeline.
export type Period = { label: string; from: number; to: number; eventId: string };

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
  // Why it is on the list. Shown on the homepage bucket list.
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
  tagline: string;
  hero: Photo;
  // "wide" fills the screen. "tall" sits a portrait photo beside the title.
  heroLayout: "wide" | "tall";
  tone: "terracotta" | "olive" | "sand" | "charcoal";
  background: string[];
  builders: string[];
  design: string[];
  designPhotos: [Photo, Photo];
  figures: Figure[];
  role: string[];
  changes: { when: string; what: string }[];
  remains: string[];
  remainsPhoto: Photo;
  aside: Aside;
  travel: TravelNotes;
  sources: Source[];
};

export type Country = {
  name: string;
  href: string;
  // Links shown under the main tabs while browsing this country.
  sections: { name: string; href: string }[];
  places: Place[];
};
