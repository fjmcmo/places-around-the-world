import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlacePage } from "../../components/place-page";
import { spain } from "../../content/spain";

export function generateStaticParams() {
  return spain.places.map(({ slug }) => ({ place: slug }));
}

async function getPlace(params: PageProps<"/spain/[place]">["params"]) {
  const { place: slug } = await params;
  return spain.places.find((place) => place.slug === slug) ?? notFound();
}

export async function generateMetadata({
  params,
}: PageProps<"/spain/[place]">): Promise<Metadata> {
  const place = await getPlace(params);
  return { title: `${place.name}, ${place.city}`, description: place.tagline };
}

export default async function Page({ params }: PageProps<"/spain/[place]">) {
  return <PlacePage country={spain} place={await getPlace(params)} />;
}
