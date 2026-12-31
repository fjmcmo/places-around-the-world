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
  description: "A picture journal of the places I want to see.",
};

// The navigation only needs names and links, not the full content.
const navigation = countries.map(
  ({ name, href, destinations, themes }) => ({
    name,
    href,
    sections: [
      ...destinations.map((city) => ({
        name: city.name,
        href: `${href}/${city.slug}`,
      })),
      ...themes,
    ],
  }),
);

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
        <footer className="px-5 py-10 text-center text-sm text-muted">
          <Link href="/credits" className="quiet-link">
            Photo credits
          </Link>
        </footer>
      </body>
    </html>
  );
}
