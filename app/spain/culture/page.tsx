import type { Metadata } from "next";
import { GalleryPage } from "../../components/gallery-page";
import { history, life } from "../../content/spain/themes";

export const metadata: Metadata = {
  title: life.name,
  description: life.line,
};

export default function CulturePage() {
  return <GalleryPage page={life} next={history} />;
}
