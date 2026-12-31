import Link from "next/link";
import type { Period, TimelineEvent } from "../content/types";
import { AsideNote } from "./aside-note";
import { Figure } from "./figure";
import { PeriodBar } from "./period-bar";

export function Timeline({
  events,
  periods,
}: {
  events: TimelineEvent[];
  periods?: Period[];
}) {
  return (
    <div>
      {periods && <PeriodBar periods={periods} />}
      {events.map((event, index) => (
        <details
          key={event.id}
          id={event.id}
          open={index === 0}
          className="group border-t border-current/25 last:border-b"
        >
          <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-2 py-7 md:grid-cols-[15rem_1fr_auto]">
            <span className="font-serif text-4xl font-semibold sm:text-5xl">
              {event.years}
            </span>
            <span className="col-span-2 row-start-2 md:col-span-1 md:row-start-auto">
              <h3 className="text-2xl underline-offset-4 group-hover:underline sm:text-3xl">
                {event.title}
              </h3>
              <span className="mt-2 block max-w-prose leading-7 opacity-80">
                {event.summary}
              </span>
            </span>
            <span
              aria-hidden
              className="text-3xl font-light transition-transform duration-300 group-open:rotate-45"
            >
              +
            </span>
          </summary>

          <div
            className={`grid gap-8 pt-2 pb-12 lg:gap-14 ${event.photo ? "lg:grid-cols-2" : "md:pl-[16.5rem]"}`}
          >
            {event.photo && (
              <Figure
                photo={event.photo}
                caption={event.caption}
                ratio="max-h-[38rem]"
              />
            )}
            <div className="max-w-prose">
              {event.text.map((paragraph) => (
                <p key={paragraph} className="mb-4 leading-8">
                  {paragraph}
                </p>
              ))}
              <h4 className="mt-7 font-semibold">How things changed</h4>
              <p className="mt-1 leading-8">{event.change}</p>
              {event.figures && (
                <>
                  <h4 className="mt-7 font-semibold">People to know</h4>
                  <ul className="mt-1 space-y-2 leading-7">
                    {event.figures.map((figure) => (
                      <li key={figure.name}>
                        {figure.href ? (
                          <Link href={figure.href} className="text-link">
                            {figure.name}
                          </Link>
                        ) : (
                          <span className="font-medium">{figure.name}</span>
                        )}
                        : {figure.note}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {event.aside && <AsideNote aside={event.aside} />}
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
