import type { Metadata } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import { NavLinks, SiteNav } from "./components/site-nav";
import { countries } from "./content/countries";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["600"],
});

export const metadata: Metadata = {
  title: {
    default: "Places Around the World",
    template: "%s | Places Around the World",
  },
  description: "An exploration of places, history, and culture.",
};

// The navigation only needs names and links, not the full content.
const navigation = countries.map(({ name, href, sections }) => ({
  name,
  href,
  sections,
}));

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${cormorant.variable} antialiased`}
    >
      <body className="flex min-h-svh flex-col">
        <Suspense fallback={<NavLinks countries={navigation} pathname="" />}>
          <SiteNav countries={navigation} />
        </Suspense>
        <main className="flex-1">{children}</main>
        <footer className="bg-charcoal text-ivory">
          <div className="wrap flex flex-wrap items-baseline justify-between gap-6 py-12">
            <p className="font-serif text-2xl font-semibold">
              Places Around the World
            </p>
            <Link href="/credits" className="text-link">
              Photo credits
            </Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
