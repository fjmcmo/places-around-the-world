import type { Metadata } from "next";
import { photos } from "../content/photos";
import type { Photo } from "../content/types";

export const metadata: Metadata = { title: "Photo credits" };

export default function CreditsPage() {
  const all: Photo[] = Object.values(photos);

  return (
    <div className="wrap py-16 sm:py-24">
      <h1 className="text-5xl sm:text-7xl">Photo credits</h1>
      <p className="mt-6 max-w-prose leading-8">
        The photographs come from Wikimedia Commons, where their creators share
        them for others to use. They have been resized and cropped to fit. The
        map uses Natural Earth data, with Spanish regions from the Instituto
        Geográfico Nacional (CC BY 4.0) through es-atlas.
      </p>
      <ul className="mt-12 grid gap-x-12 gap-y-4 text-sm leading-6 md:grid-cols-2">
        {all.map((photo) => (
          <li key={photo.source}>
            <a href={photo.source} className="text-link">
              {photo.alt}
            </a>
            . {photo.artist},{" "}
            <a href={photo.licenseUrl} className="text-link">
              {photo.license}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
