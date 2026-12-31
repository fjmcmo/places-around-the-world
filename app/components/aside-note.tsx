import type { Aside } from "../content/types";

export function AsideNote({ aside }: { aside: Aside }) {
  return (
    <aside className="mt-6 bg-sand p-5 leading-7 text-charcoal">
      <strong className="font-serif text-xl text-terracotta">
        {aside.kind}
      </strong>
      <p className="mt-1">{aside.text}</p>
    </aside>
  );
}
