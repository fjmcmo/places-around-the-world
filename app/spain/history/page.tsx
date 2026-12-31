import type { Metadata } from "next";
import { GalleryPage } from "../../components/gallery-page";
import { details, history } from "../../content/spain/themes";

export const metadata: Metadata = {
  title: history.name,
  description: history.line,
};

export default function HistoryPage() {
  return <GalleryPage page={history} next={details} ordered />;
}
