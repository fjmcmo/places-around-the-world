import Image from "next/image";
import Link from "next/link";
import type { Photo } from "../content/types";

// A large photo that leads to another page, with the name set on it.
export function PhotoLink({
  href,
  name,
  photo,
  className,
  sizes = "100vw",
}: {
  href: string;
  name: string;
  photo: Photo;
  className: string;
  sizes?: string;
}) {
  return (
    <Link
      href={href}
      className={`reveal group relative block overflow-clip bg-charcoal text-ivory ${className}`}
    >
      <Image
        src={photo.image}
        alt=""
        fill
        sizes={sizes}
        placeholder="blur"
        className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
      />
      <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-charcoal/75 to-transparent px-5 pt-28 pb-5 font-serif text-5xl leading-none font-semibold tracking-tight sm:px-8 sm:pb-8 sm:text-7xl">
        {name}
      </span>
    </Link>
  );
}
