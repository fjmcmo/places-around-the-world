"use client";

import { select } from "d3-selection";
import "d3-transition";
import {
  zoom,
  zoomIdentity,
  type D3ZoomEvent,
  type ZoomBehavior,
} from "d3-zoom";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  type MouseEvent,
  type ReactNode,
} from "react";

type Region = {
  name: string;
  href: string;
  path: string;
  bounds: [[number, number], [number, number]];
};

const CLOSEST = 16;

export function MapView({
  width,
  height,
  regions,
  children,
}: {
  width: number;
  height: number;
  regions: Region[];
  children: ReactNode;
}) {
  const router = useRouter();
  const svg = useRef<SVGSVGElement>(null);
  const world = useRef<SVGGElement>(null);
  const behavior = useRef<ZoomBehavior<SVGSVGElement, unknown>>(null);

  useEffect(() => {
    regions.forEach(({ href }) => router.prefetch(href));
  }, [regions, router]);

  useLayoutEffect(() => {
    const element = svg.current;
    if (!element) return;

    // The map fills the screen, so its sides or its top may be out of view.
    const visible = (): [[number, number], [number, number]] => {
      const { clientWidth, clientHeight } = element;
      const scale = Math.max(clientWidth / width, clientHeight / height) || 1;
      const x = (width - clientWidth / scale) / 2;
      const y = (height - clientHeight / scale) / 2;
      return [
        [x, y],
        [width - x, height - y],
      ];
    };

    const map = zoom<SVGSVGElement, unknown>()
      .extent(visible)
      .translateExtent([
        [0, 0],
        [width, height],
      ])
      .scaleExtent([1, CLOSEST])
      .on("zoom", ({ transform }: D3ZoomEvent<SVGSVGElement, unknown>) => {
        world.current?.setAttribute("transform", transform.toString());
        // Labels use this to stay the same size on screen.
        element.style.setProperty("--zoom", String(transform.k));
      });
    behavior.current = map;
    const selection = select(element).call(map);
    // Start from the whole world again after coming back from a gallery.
    selection.call(map.transform, zoomIdentity);

    return () => {
      selection.interrupt().on(".zoom", null);
    };
  }, [width, height]);

  function visit(event: MouseEvent, { bounds, href }: Region) {
    const newTab =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (newTab || event.button !== 0) return;
    event.preventDefault();

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !svg.current || !behavior.current) {
      router.push(href);
      return;
    }
    const [[left, top], [right, bottom]] = bounds;
    const target = zoomIdentity
      .translate(width / 2, height / 2)
      .scale(CLOSEST / 2)
      .translate(-(left + right) / 2, -(top + bottom) / 2);
    select(svg.current)
      .transition()
      .duration(1500)
      .call(behavior.current.transform, target)
      .on("end", () => router.push(href));
  }

  function zoomBy(factor: number) {
    if (!svg.current || !behavior.current) return;
    select(svg.current)
      .transition()
      .duration(300)
      .call(behavior.current.scaleBy, factor);
  }

  return (
    <div className="absolute inset-0 overflow-clip">
      <svg
        ref={svg}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid slice"
        className="size-full cursor-grab touch-none [--zoom:1] active:cursor-grabbing"
      >
        <g ref={world}>
          {children}
          {regions.map((region) => {
            const [[left, top], [right, bottom]] = region.bounds;
            const x = (left + right) / 2;
            const y = (top + bottom) / 2;
            return (
              <a
                key={region.href}
                href={region.href}
                className="group cursor-pointer outline-none"
                onClick={(event) => visit(event, region)}
              >
                {/* A generous area to tap while the region is still small. */}
                <circle
                  cx={x}
                  cy={y}
                  className="fill-transparent [r:calc(34px/var(--zoom))]"
                />
                <circle
                  cx={x}
                  cy={y}
                  className="map-pulse pointer-events-none fill-terracotta opacity-0 [r:calc(44px/var(--zoom))]"
                />
                <path
                  d={region.path}
                  vectorEffect="non-scaling-stroke"
                  className="fill-terracotta stroke-terracotta transition-colors group-hover:fill-charcoal group-hover:stroke-charcoal group-focus-visible:fill-charcoal group-focus-visible:stroke-charcoal"
                />
                <text
                  x={left}
                  y={y}
                  textAnchor="end"
                  className="fill-terracotta stroke-ivory font-serif font-semibold [font-size:calc(21px/var(--zoom))] sm:[font-size:calc(26px/var(--zoom))] [paint-order:stroke] [stroke-width:calc(5px/var(--zoom))] group-hover:fill-charcoal group-focus-visible:fill-charcoal group-focus-visible:underline"
                  style={{
                    translate:
                      "calc(-10px / var(--zoom)) calc(8px / var(--zoom))",
                  }}
                >
                  {region.name}
                </text>
              </a>
            );
          })}
        </g>
      </svg>
      <div className="absolute right-3 bottom-3 flex text-2xl leading-none sm:right-8 sm:bottom-6">
        <button
          type="button"
          aria-label="Zoom out"
          className="size-11 cursor-pointer transition-colors hover:text-terracotta"
          onClick={() => zoomBy(1 / 2)}
        >
          −
        </button>
        <button
          type="button"
          aria-label="Zoom in"
          className="size-11 cursor-pointer transition-colors hover:text-terracotta"
          onClick={() => zoomBy(2)}
        >
          +
        </button>
      </div>
    </div>
  );
}
