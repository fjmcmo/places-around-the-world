import { gallery } from "./places";

export function PhotoCredits() {
  return (
    <footer className="border-t border-line">
      <details className="mx-auto w-full max-w-6xl px-6 py-6 text-sm text-muted">
        <summary className="cursor-pointer">Photo credits</summary>
        <p className="mt-3">
          Photos from Wikimedia Commons, resized and cropped to fit.
        </p>
        <ul className="mt-2 space-y-1">
          {gallery.map(({ place, photo }) => (
            <li key={photo.source}>
              <a href={photo.source} className="underline">
                {place.name}
              </a>{" "}
              by {photo.artist},{" "}
              <a href={photo.licenseUrl} className="underline">
                {photo.license}
              </a>
            </li>
          ))}
        </ul>
      </details>
    </footer>
  );
}
