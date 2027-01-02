import { WorldMap } from "./components/world-map";

export default function Home() {
  return (
    // Leaves room for the navigation and footer, so the page never scrolls.
    <div className="relative h-[calc(100svh-7.25rem)] min-h-80">
      <WorldMap />
      <div className="pointer-events-none absolute bottom-6 left-[clamp(1.25rem,4vw,3.5rem)] max-w-56 sm:bottom-10 sm:max-w-72 lg:max-w-xs">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl">
          Places Around the World
        </h1>
        <p className="mt-3 leading-6">
          Choose a highlighted place to see its photos.
        </p>
      </div>
    </div>
  );
}
