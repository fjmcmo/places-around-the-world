import type { TravelNotes as Notes } from "../content/types";

export function TravelNotes({ travel }: { travel: Notes }) {
  return (
    <div className="grid gap-10 md:grid-cols-2 lg:gap-20">
      <div>
        <h2 className="text-4xl sm:text-5xl">Travel notes</h2>
        <p className="mt-5 max-w-prose text-lg leading-8">{travel.why}</p>
        {travel.visited && <p className="mt-4">Visited {travel.visited}</p>}
        {travel.notes?.map((note) => (
          <p key={note} className="mt-4 max-w-prose leading-8">
            {note}
          </p>
        ))}
        {!travel.notes && (
          <p className="mt-4 max-w-prose leading-8 opacity-80">
            Still on the list. Notes from the trip will go here.
          </p>
        )}
      </div>
      <div className="self-end">
        <h3 className="text-2xl">Good to know before going</h3>
        <ul className="mt-3 max-w-prose list-disc space-y-2 pl-5 leading-7">
          {travel.goodToKnow.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
