import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GalleryPage } from "../../components/gallery-page";
import { spain } from "../../content/spain";

const cities = spain.destinations;

export function generateStaticParams() {
  return cities.map(({ slug }) => ({ city: slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/spain/[city]">): Promise<Metadata> {
  const { city: slug } = await params;
  const city = cities.find((candidate) => candidate.slug === slug);
  return city ? { title: city.name, description: city.line } : {};
}

export default async function CityPage({ params }: PageProps<"/spain/[city]">) {
  const { city: slug } = await params;
  const index = cities.findIndex((candidate) => candidate.slug === slug);
  if (index === -1) notFound();

  return (
    <GalleryPage
      page={cities[index]}
      next={cities[(index + 1) % cities.length]}
    />
  );
}
