import type { Story } from "../types";
import { places } from "./places";

export function findPlace(slug: string) {
  const place = places.find((candidate) => candidate.slug === slug);
  if (!place) throw new Error(`Unknown place: ${slug}`);
  return place;
}

export function findStory(stories: Story[], id: string) {
  const story = stories.find((candidate) => candidate.id === id);
  if (!story) throw new Error(`Unknown story: ${id}`);
  return story;
}
