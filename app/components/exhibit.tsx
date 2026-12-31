"use client";

import Image from "next/image";
import Link from "next/link";
import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
  type MouseEvent,
  type ReactNode,
} from "react";
import type { Scene } from "../content/types";

// The open photo lives in the URL (#photo-id), so it can be linked to and the
// Back button closes it.
const CHANGE = "exhibitchange";

function subscribe(onChange: () => void) {
  const events = ["popstate", "hashchange", CHANGE];
  events.forEach((name) => window.addEventListener(name, onChange));
  return () =>
    events.forEach((name) => window.removeEventListener(name, onChange));
}

const readHash = () => window.location.hash.slice(1);

function openScene(id: string) {
  const alreadyOpen = window.history.state?.exhibit;
  window.history[alreadyOpen ? "replaceState" : "pushState"](
    { exhibit: true },
    "",
    `#${id}`,
  );
  window.dispatchEvent(new Event(CHANGE));
}

function stepTo(id: string) {
  window.history.replaceState(
    { exhibit: Boolean(window.history.state?.exhibit) },
    "",
    `#${id}`,
  );
  window.dispatchEvent(new Event(CHANGE));
}

function closeScene() {
  if (window.history.state?.exhibit) {
    window.history.back();
    return;
  }
  // Arrived by a direct link, so there is no gallery to go back to.
  window.history.replaceState(null, "", window.location.pathname);
  window.dispatchEvent(new Event(CHANGE));
}

const isPlainClick = (event: MouseEvent) =>
  event.button === 0 &&
  !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);

const SceneIds = createContext<string[]>([]);

// Wraps a page of photos and shows the story of whichever one is chosen.
export function Exhibit({
  scenes,
  children,
}: {
  scenes: Scene[];
  children: ReactNode;
}) {
  const hash = useSyncExternalStore(subscribe, readHash, () => "");
  const index = scenes.findIndex(({ id }) => id === hash);

  return (
    <SceneIds value={scenes.map(({ id }) => id)}>
      {children}
      <Viewer scenes={scenes} index={index} />
    </SceneIds>
  );
}

export function SceneLink({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={`#${id}`}
      className={className}
      onClick={(event) => {
        if (!isPlainClick(event)) return;
        event.preventDefault();
        openScene(id);
      }}
    >
      {children}
    </a>
  );
}

function Viewer({ scenes, index }: { scenes: Scene[]; index: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const panels = useRef<HTMLDivElement>(null);
  const scene = scenes[index];
  const open = Boolean(scene);

  useLayoutEffect(() => {
    if (!open) return;
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, [open]);

  useLayoutEffect(() => {
    panels.current?.scrollTo(0, 0);
  }, [index]);

  const step = (by: number) =>
    stepTo(scenes[(index + by + scenes.length) % scenes.length].id);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={scene && `story-${scene.id}`}
      className="exhibit m-0 h-dvh max-h-none w-full max-w-none grid-cols-1 grid-rows-[minmax(0,1fr)_auto] bg-ivory text-charcoal open:grid lg:grid-cols-[minmax(0,1fr)_28rem] lg:grid-rows-[auto_minmax(0,1fr)]"
      onCancel={(event) => {
        event.preventDefault();
        closeScene();
      }}
      onClose={() => {
        // The browser can force a dialog shut. Keep the URL in step.
        if (scene && readHash() === scene.id) closeScene();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
    >
      {scene && (
        <>
          <div className="row-start-2 flex items-center justify-between gap-6 px-6 py-4 text-sm lg:col-start-2 lg:row-start-1 lg:px-10 lg:pt-8">
            <button type="button" className="quiet-link" onClick={closeScene}>
              Close
            </button>
            <div className="flex gap-6">
              <button
                type="button"
                className="quiet-link"
                onClick={() => step(-1)}
              >
                Previous
              </button>
              <button
                type="button"
                className="quiet-link"
                onClick={() => step(1)}
              >
                Next
              </button>
            </div>
          </div>

          <div
            ref={panels}
            className="row-start-1 overflow-y-auto overscroll-contain lg:contents"
          >
            <div
              key={`photo-${scene.id}`}
              className="exhibit-photo flex items-center justify-center bg-charcoal lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:min-h-0 lg:p-10"
              onClick={(event) => {
                if (event.target === event.currentTarget) closeScene();
              }}
            >
              <Image
                src={scene.photo.image}
                alt={scene.photo.alt}
                sizes="(min-width: 1024px) 75vw, 100vw"
                placeholder="blur"
                loading="eager"
                className="max-h-[62svh] w-auto max-w-full object-contain lg:max-h-full"
              />
            </div>
            <Story key={scene.id} scene={scene} />
          </div>
        </>
      )}
    </dialog>
  );
}

function Story({ scene }: { scene: Scene }) {
  const { photo, aside, link, more } = scene;

  return (
    <div className="exhibit-story px-6 pt-7 pb-10 lg:col-start-2 lg:row-start-2 lg:overflow-y-auto lg:px-10 lg:pt-6">
      {scene.place && <p className="text-sm text-muted">{scene.place}</p>}
      <h2 id={`story-${scene.id}`} className="mt-2 text-4xl lg:text-5xl">
        {scene.title}
      </h2>
      <div className="mt-5 space-y-4 leading-7">
        {scene.text.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {link && (
        <Link
          href={link.href}
          className="text-link mt-6 inline-block text-terracotta"
        >
          {link.label}
        </Link>
      )}
      <div className="mt-8">
        {aside && (
          <Expandable title={asideTitles[aside.kind]}>
            <p>{aside.text}</p>
          </Expandable>
        )}
        {more?.map(({ title, text, rows }) => (
          <Expandable key={title} title={title}>
            {text?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {rows && (
              <dl className="space-y-3">
                {rows.map((row) => (
                  <div key={row.label}>
                    <dt className="font-medium">
                      {row.href ? (
                        <StoryLink href={row.href}>{row.label}</StoryLink>
                      ) : (
                        row.label
                      )}
                    </dt>
                    {row.text && <dd>{row.text}</dd>}
                  </div>
                ))}
              </dl>
            )}
          </Expandable>
        ))}
      </div>
      <p className="mt-8 text-xs leading-5 text-muted">
        Photo:{" "}
        <a href={photo.source} className="text-link">
          {photo.artist}
        </a>
        , {photo.license}
      </p>
    </div>
  );
}

const asideTitles = {
  Legend: "The legend",
  Debated: "What historians debate",
  Interpretation: "A matter of interpretation",
};

function Expandable({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <details className="group">
      <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 py-2 font-serif text-xl font-semibold transition-colors hover:text-terracotta">
        {title}
        <span
          aria-hidden
          className="font-sans font-normal transition-transform duration-300 group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="space-y-3 pt-1 pb-5 text-[0.95rem] leading-7">
        {children}
      </div>
    </details>
  );
}

// A link that opens its photo right away if it is on this page.
function StoryLink({ href, children }: { href: string; children: string }) {
  const ids = useContext(SceneIds);
  const [path, id] = href.split("#");

  return (
    <Link
      href={href}
      className="text-link"
      onClick={(event) => {
        if (!isPlainClick(event)) return;
        if (path === window.location.pathname && ids.includes(id)) {
          event.preventDefault();
          stepTo(id);
        }
      }}
    >
      {children}
    </Link>
  );
}
