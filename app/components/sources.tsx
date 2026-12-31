import type { Source } from "../content/types";

export function Sources({ sources }: { sources: Source[] }) {
  return (
    <section className="wrap py-14 text-muted">
      <h2 className="text-3xl text-charcoal">Sources and further reading</h2>
      <ul className="mt-5 grid gap-x-12 gap-y-3 md:grid-cols-2">
        {sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} className="text-link text-charcoal">
              {source.title}
            </a>
            , {source.publisher}
          </li>
        ))}
      </ul>
    </section>
  );
}
