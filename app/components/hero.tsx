import Image from "next/image";
import type { Photo } from "../content/types";

type HeroProps = {
  photo: Photo;
  title: string;
  subtitle?: string;
  detail?: string;
  layout?: "wide" | "tall";
  // Use "h2" when the hero opens a section partway down a page.
  heading?: "h1" | "h2";
};

export function Hero({
  photo,
  title,
  subtitle,
  detail,
  layout = "wide",
  heading: Heading = "h1",
}: HeroProps) {
  if (layout === "tall") {
    return (
      <div className="bg-charcoal text-ivory lg:grid lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col justify-end px-[clamp(1.25rem,4vw,3rem)] py-14 lg:py-20">
          {detail && <p className="mb-4 text-stone">{detail}</p>}
          <Heading className="text-6xl sm:text-8xl">{title}</Heading>
          {subtitle && (
            <p className="mt-6 max-w-lg text-lg leading-8 sm:text-xl">
              {subtitle}
            </p>
          )}
        </div>
        <div className="overflow-clip">
          <Image
            src={photo.image}
            alt={photo.alt}
            sizes="(min-width: 1024px) 50vw, 100vw"
            placeholder="blur"
            preload={Heading === "h1"}
            className="drift h-[70svh] w-full object-cover lg:h-[calc(100svh-7rem)] lg:min-h-[36rem]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-[min(calc(100svh-7rem),60rem)] items-end overflow-clip bg-charcoal text-ivory">
      <Image
        src={photo.image}
        alt={photo.alt}
        fill
        sizes="100vw"
        placeholder="blur"
        preload={Heading === "h1"}
        className="drift object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-charcoal/90 via-charcoal/50 to-transparent" />
      <div className="wrap relative pt-64 pb-12 sm:pb-20">
        {detail && <p className="mb-4">{detail}</p>}
        <Heading className="max-w-5xl text-6xl sm:text-8xl">{title}</Heading>
        {subtitle && (
          <p className="mt-5 max-w-2xl text-lg leading-8 sm:text-xl">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
