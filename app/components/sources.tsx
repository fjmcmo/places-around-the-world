import type { Source } from "../content/types";

export function Sources({ sources }: { sources: Source[] }) {
  return (
    <details className="px-5 py-16 text-center text-sm leading-6 text-muted sm:py-24">
      <summary className="quiet-link inline-block cursor-pointer list-none">
        Sources and further reading
      </summary>
      <ul className="mx-auto max-w-2xl space-y-2 pt-6">
        {sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} className="text-link text-charcoal">
              {source.title}
            </a>
            , {source.publisher}
          </li>
        ))}
      </ul>
    </details>
  );
}
