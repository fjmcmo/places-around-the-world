import spanishAtlas from "es-atlas/es/autonomous_regions.json";
import { merge } from "topojson-client";
import type {
  GeometryCollection,
  MultiPolygon,
  Polygon,
  Topology,
} from "topojson-specification";

type Atlas = Topology<{ autonomous_regions: GeometryCollection }>;
const atlas = spanishAtlas as unknown as Atlas;

function spanishRegions(...ids: string[]) {
  return merge(
    atlas,
    atlas.objects.autonomous_regions.geometries.filter(({ id }) =>
      ids.includes(String(id)),
    ) as (Polygon | MultiPolygon)[],
  );
}

// The places that can be clicked on the homepage map.
export const mapRegions = [
  {
    name: "Southern Spain",
    href: "/spain",
    // Andalusia, Murcia and the Valencian Community.
    shape: spanishRegions("01", "14", "10"),
  },
];

// Countries drawn in finer detail, because the map zooms in close to them.
export const detailedCountries = [
  "Spain",
  "Portugal",
  "France",
  "Andorra",
  "Morocco",
  "Algeria",
  "Tunisia",
  "Italy",
  "United Kingdom",
  "Ireland",
];
