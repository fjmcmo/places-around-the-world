import type { Metadata } from "next";
import { GalleryPage } from "../../components/gallery-page";
import { details, life } from "../../content/spain/themes";

export const metadata: Metadata = {
  title: details.name,
  description: details.line,
};

export default function ArchitecturePage() {
  return <GalleryPage page={details} next={life} />;
}
