import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature, merge, mesh } from "topojson-client";
import type {
  GeometryCollection,
  MultiPolygon,
  Polygon,
  Topology,
} from "topojson-specification";
import coarseAtlas from "world-atlas/countries-110m.json";
import fineAtlas from "world-atlas/countries-50m.json";
import { detailedCountries, mapRegions } from "../content/map";
import { MapView } from "./map-view";

type Country = (Polygon | MultiPolygon) & { properties: { name: string } };
type World = Topology<{
  countries: { type: "GeometryCollection"; geometries: Country[] };
}>;
const coarse = coarseAtlas as unknown as World;
const fine = fineAtlas as unknown as World;

const WIDTH = 1600;

// Everything here runs once, when the site is built. Visitors only receive the
// finished outlines.
const isDetailed = (country: Country) =>
  detailedCountries.includes(country.properties.name);
const land = merge(
  coarse,
  coarse.objects.countries.geometries.filter(
    (country) =>
      country.properties.name !== "Antarctica" && !isDetailed(country),
  ),
);
const nearby: GeometryCollection = {
  type: "GeometryCollection",
  geometries: fine.objects.countries.geometries.filter(isDetailed),
};

const projection = geoNaturalEarth1().fitWidth(WIDTH, land);
const draw = geoPath(projection);
const height = Math.ceil(draw.bounds(land)[1][1]);
const rough = geoPath(projection).digits(1);
const sharp = geoPath(projection).digits(2);

const landPath = rough(land) ?? "";
const nearbyPath = sharp(feature(fine, nearby)) ?? "";
const borderPath = rough(
  mesh(
    coarse,
    coarse.objects.countries,
    (a, b) =>
      a !== b &&
      !(isDetailed(a as Country) &&
        isDetailed(b as Country)),
  ),
);
const nearbyBorderPath = sharp(mesh(fine, nearby, (a, b) => a !== b));

const regions = mapRegions.map(({ name, href, shape }) => ({
  name,
  href,
  path: sharp(shape) ?? "",
  bounds: draw.bounds(shape),
}));

export function WorldMap() {
  return (
    <MapView width={WIDTH} height={height} regions={regions}>
      <g className="fill-land stroke-land">
        <path d={landPath} vectorEffect="non-scaling-stroke" />
        <path d={nearbyPath} vectorEffect="non-scaling-stroke" />
      </g>
      <g className="fill-none stroke-ivory">
        <path d={borderPath ?? ""} vectorEffect="non-scaling-stroke" />
        <path d={nearbyBorderPath ?? ""} vectorEffect="non-scaling-stroke" />
      </g>
    </MapView>
  );
}
