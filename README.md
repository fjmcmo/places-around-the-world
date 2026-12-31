# Places Around the World

A travel, history and culture journal, built with Next.js.

Run `npm run dev` and open http://localhost:3000. Pushing to `main` publishes the site.

## Where things are

- `app/content/` holds all the writing. Spain is in `app/content/spain/`.
- `app/photos/` holds the images. `app/content/photos.ts` lists each one with its description and credit.
- `app/components/` holds the shared layouts.

## Add travel notes after a trip

In `app/content/spain/places.ts`, find the place and add to its `travel` section:

```ts
visited: "May 2027",
notes: ["What it was like."],
```

## Add a destination in Spain

Add an entry to `places.ts`. Its page and its line on the bucket list are created automatically. To feature it on the Spain page, add a `PlaceLink` in `app/spain/page.tsx`.

## Add a country

1. Create `app/content/<country>/` with a `Country` object like the one in `app/content/spain/index.ts`.
2. Add it to `app/content/countries.ts`. This creates its tab and adds its places to the bucket list.
3. Create `app/<country>/page.tsx` and `app/<country>/[place]/page.tsx`, using the Spain files as a model.
