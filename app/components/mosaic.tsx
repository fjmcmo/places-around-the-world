import Image from "next/image";
import type { CSSProperties } from "react";
import type { Scene } from "../content/types";
import { SceneLink } from "./exhibit";

// A block is a group of columns that share one height. Each column holds one
// photo, or two stacked.
type Block = Scene[][];
type Shape = "full" | "stack" | "pair" | "frame" | "trio";

const RHYTHM: Shape[] = [
  "stack",
  "full",
  "frame",
  "pair",
  "trio",
  "stack",
  "pair",
  "full",
];

const ratio = ({ photo: { image } }: Scene) =>
  Math.min(image.width / image.height, 2.4);
const isTall = (scene: Scene) => ratio(scene) < 1;
const columnRatio = (column: Scene[]) =>
  1 / column.reduce((sum, scene) => sum + 1 / ratio(scene), 0);
const blockRatio = (block: Block) =>
  block.reduce((sum, column) => sum + columnRatio(column), 0);

// Tries to build one shape around the next photo. Unless the order matters, it
// may look a few photos ahead for a good match.
function build(shape: Shape, rest: Scene[], ordered: boolean, flip: boolean) {
  const [first] = rest;
  const nearby = (count: number) => rest.slice(0, ordered ? count : count + 3);
  const choose = (talls: number, wides: number) => {
    const pool = nearby(talls + wides);
    const tall = pool.filter(isTall).slice(0, talls);
    const wide = pool.filter((scene) => !isTall(scene)).slice(0, wides);
    const fits =
      tall.length === talls &&
      wide.length === wides &&
      (tall.includes(first) || wide.includes(first));
    return fits ? { tall, wide } : undefined;
  };

  if (shape === "full") return isTall(first) ? undefined : [[first]];
  if (shape === "stack") {
    const found = choose(1, 2);
    if (!found) return;
    const { tall, wide } = found;
    if (!ordered) return flip ? [wide, tall] : [tall, wide];
    if (rest[0] === tall[0]) return [tall, wide];
    return rest[2] === tall[0] ? [wide, tall] : undefined;
  }
  if (shape === "frame") {
    const found = ordered ? undefined : choose(2, 2);
    return found && [[found.tall[0]], found.wide, [found.tall[1]]];
  }
  if (shape === "trio") {
    const found = choose(3, 0) ?? choose(2, 1);
    if (!found) return;
    const chosen = [...found.tall, ...found.wide];
    return rest.filter((scene) => chosen.includes(scene)).map((scene) => [scene]);
  }
  const partner = nearby(2)
    .slice(1)
    .find((scene) => !(isTall(first) && isTall(scene)));
  return partner && [[first], [partner]];
}

function arrange(scenes: Scene[], ordered: boolean) {
  const blocks: Block[] = [];
  let rest = scenes;
  let beat = 0;
  while (rest.length > 0) {
    let block: Block | undefined;
    for (let skip = 0; skip < RHYTHM.length && !block; skip++) {
      const shape = RHYTHM[(beat + skip) % RHYTHM.length];
      block = build(shape, rest, ordered, blocks.length % 2 === 1);
      if (block) beat += skip + 1;
    }
    block ??= [[rest[0]]];
    const used = block.flat();
    rest = rest.filter((scene) => !used.includes(scene));
    blocks.push(block);
  }
  return blocks;
}

// Flex shares below are multiplied by 10 because shares that add up to less
// than 1 would leave part of the block empty.
const ALIGN = ["sm:mr-auto", "sm:ml-auto", "sm:mx-auto"];

export function Mosaic({
  scenes,
  ordered = false,
}: {
  scenes: Scene[];
  // Keeps the photos in sequence and always shows their labels.
  ordered?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2 sm:gap-5">
      {arrange(scenes, ordered).map((block, index) => {
        const total = blockRatio(block);
        const full = block.flat().length === 1 && total > 1;
        const talls = block.flat().filter(isTall);
        // With an odd number of tall photos, the last takes a whole phone row.
        const alone = talls.length % 2 === 1 ? talls.at(-1) : undefined;

        return (
          <div
            key={block[0][0].id}
            style={
              {
                "--ratio": full ? Math.max(total, 1.9) : total,
                "--width": full ? "none" : `${total * 50}rem`,
              } as CSSProperties
            }
            className={`grid w-full grid-flow-dense grid-cols-2 gap-2 sm:flex sm:aspect-(--ratio) sm:max-w-(--width) sm:gap-5 ${full ? "" : `px-2 sm:px-5 ${ALIGN[index % 3]}`}`}
          >
            {block.map((column) => (
              <div
                key={column[0].id}
                style={{ "--grow": columnRatio(column) * 10 } as CSSProperties}
                className="contents sm:flex sm:min-w-0 sm:flex-[var(--grow)_1_0%] sm:flex-col sm:gap-5"
              >
                {column.map((scene) => (
                  <Tile
                    key={scene.id}
                    scene={scene}
                    labeled={ordered}
                    phoneClass={
                      !isTall(scene)
                        ? "col-span-2 aspect-(--own)"
                        : scene === alone
                          ? "col-span-2 aspect-4/5"
                          : "aspect-3/4"
                    }
                    share={columnRatio(column) / total}
                  />
                ))}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function Tile({
  scene,
  labeled,
  phoneClass,
  share,
}: {
  scene: Scene;
  labeled: boolean;
  phoneClass: string;
  share: number;
}) {
  return (
    <div
      id={scene.id}
      style={
        { "--own": ratio(scene), "--share": 10 / ratio(scene) } as CSSProperties
      }
      className={`reveal sm:aspect-auto sm:min-h-0 sm:flex-[var(--share)_1_0%] ${phoneClass}`}
    >
      <SceneLink
        id={scene.id}
        className="group relative block h-full overflow-clip text-ivory"
      >
        <Image
          src={scene.photo.image}
          alt={scene.photo.alt}
          fill
          sizes={`(min-width: 640px) ${Math.ceil(share * 100)}vw, ${phoneClass.includes("col-span-2") ? 100 : 50}vw`}
          placeholder="blur"
          className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
        />
        <span
          className={`absolute inset-x-0 bottom-0 bg-linear-to-t from-charcoal/80 to-transparent p-4 pt-20 transition-opacity duration-500 sm:p-6 sm:pt-28 ${labeled ? "" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"}`}
        >
          {labeled && <span className="block text-sm">{scene.place}</span>}
          <span className="block font-serif text-2xl leading-tight font-semibold sm:text-3xl">
            {scene.title}
          </span>
        </span>
      </SceneLink>
    </div>
  );
}
