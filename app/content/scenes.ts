import type {
  Detail,
  Person,
  Photo,
  Place,
  Scene,
  Story,
  TimelineEvent,
} from "./types";

// These turn the longer writing into photo stories: a short text up front,
// and everything else in sections that stay closed until opened.

export function storyScene(story: Story, changes: Partial<Scene> = {}): Scene {
  return {
    id: story.id,
    photo: story.photo,
    title: story.title,
    place: story.caption,
    text: story.text,
    aside: story.aside,
    ...changes,
  };
}

export function personScene(person: Person): Scene {
  return {
    id: person.id,
    photo: person.photo,
    title: person.name,
    place: person.dates,
    text: [person.biography],
    aside: person.aside,
    more: [
      { title: person.role, text: [person.significance] },
      {
        title: "Places in this story",
        rows: person.places.map(({ name, href }) => ({
          label: name,
          text: "",
          href,
        })),
      },
      { title: "About this image", text: [person.caption] },
    ],
  };
}

export function eventScene(
  event: TimelineEvent,
  photo: Photo | undefined = event.photo,
): Scene {
  if (!photo) throw new Error(`${event.id} needs a photo`);
  const more: Detail[] = [
    { title: "What happened next", text: event.text.slice(1) },
    { title: "How things changed", text: [event.change] },
  ];
  if (event.figures) {
    more.push({
      title: "People to know",
      rows: event.figures.map(({ name, note, href }) => ({
        label: name,
        text: note,
        href,
      })),
    });
  }
  if (event.caption) {
    more.push({ title: "About this image", text: [event.caption] });
  }
  return {
    id: event.id,
    photo,
    title: event.title,
    place: event.years,
    text: [event.summary, event.text[0]],
    aside: event.aside,
    more,
  };
}

export function placeDetails(place: Place): Pick<Scene, "aside" | "more"> {
  const { visited, notes, goodToKnow } = place.travel;
  const more: Detail[] = [
    { title: "The background", text: place.background },
    { title: "Who built it, and why", text: place.builders },
    { title: "Design and construction", text: place.design },
    { title: "Its place in the world", text: place.role },
    {
      title: "How it changed",
      rows: place.changes.map(({ when, what }) => ({
        label: when,
        text: what,
      })),
    },
    { title: "What remains today", text: place.remains },
    {
      title: "People to know",
      rows: place.figures.map(({ name, note, href }) => ({
        label: name,
        text: note,
        href,
      })),
    },
    { title: "Before going", text: [place.travel.why, ...goodToKnow] },
  ];
  if (notes) {
    more.unshift({
      title: visited ? `My notes from ${visited}` : "My notes",
      text: notes,
    });
  }
  return { aside: place.aside, more };
}
