"use client";

import type { Period } from "../content/types";

const shades = [
  "bg-stone text-charcoal",
  "bg-terracotta text-ivory",
  "bg-sand text-charcoal",
];

// Each segment is as wide as the period was long. Choosing one opens its event.
export function PeriodBar({ periods }: { periods: Period[] }) {
  function show(eventId: string) {
    const event = document.getElementById(eventId);
    if (event instanceof HTMLDetailsElement) {
      event.open = true;
      event.scrollIntoView();
      event.querySelector("summary")?.focus({ preventScroll: true });
    }
  }

  return (
    <div className="mb-14 hidden lg:block">
      <div className="flex gap-px">
        {periods.map((period, index) => (
          <button
            key={period.eventId}
            type="button"
            onClick={() => show(period.eventId)}
            style={{ flexGrow: period.to - period.from }}
            className={`h-24 min-w-0 basis-0 cursor-pointer px-2 pb-2 text-left text-sm leading-tight transition-[padding] hover:pb-5 ${shades[index % shades.length]}`}
          >
            <span className="flex h-full items-end">{period.label}</span>
          </button>
        ))}
      </div>
      <div className="mt-2 flex gap-px text-sm opacity-75" aria-hidden>
        {periods.map((period) => (
          <span
            key={period.eventId}
            style={{ flexGrow: period.to - period.from }}
            className="min-w-0 basis-0"
          >
            {period.from}
          </span>
        ))}
      </div>
    </div>
  );
}
