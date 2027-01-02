# Places Around the World

A photo journal of places to visit, built with Next.js.

Run `npm run dev` and open http://localhost:3000. Pushing to `main` publishes the site.

## How it works

Every page is a gallery. Every photo is a **scene**: a picture with a title and a short text that opens when someone chooses it. Longer writing goes in `more`, which stays closed until opened. The layout arranges itself from the shapes of the photos.

- `app/content/` holds the writing. Each city in Spain has its own file in `app/content/spain/`.
- `app/photos/` holds the images. `app/content/photos.ts` lists each one with its description and credit.
- `app/content/map.ts` lists the places you can click on the homepage map.
- `app/content/spain/highlights.ts` chooses the landmarks and photos on the Spain page.
- `app/components/` holds the gallery (`mosaic.tsx`) and the photo viewer (`exhibit.tsx`).

## Add a photo

1. Put the image in `app/photos/` and add it to `app/content/photos.ts`.
2. Add a scene to a city file, such as `app/content/spain/granada.ts`:

```ts
{
  id: "a-short-name",
  photo: photos.myPhoto,
  title: "A title that makes people curious",
  place: "Where it is",
  text: ["40 to 80 words."],
},
```

## Add travel notes after a trip

In `app/content/spain/places.ts`, find the place and add to its `travel` section. The notes appear in that photo's story.

```ts
visited: "May 2027",
notes: ["What it was like."],
```

## Add a city in Spain

Create a file like `granada.ts` and add it to `destinations` in `app/content/spain/index.ts`. Its page and navigation link are created automatically. Then add a `PhotoLink` for it in `app/spain/page.tsx`.

## Add a country

1. Create `app/content/<country>/` with a `Country` object like the one in `app/content/spain/index.ts`.
2. Add it to `app/content/countries.ts` to create its tab.
3. Add it to `app/content/map.ts` to make it clickable on the homepage map.
4. Create `app/<country>/page.tsx` and `app/<country>/[city]/page.tsx`, using the Spain files as a model.
