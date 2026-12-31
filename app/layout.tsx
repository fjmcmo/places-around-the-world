import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PhotoCredits } from "./photo-credits";
import { countries } from "./places";
import { Tabs } from "./tabs";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Places Around the World",
  description: "Places I want to visit, starting with Muslim Spain.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Tabs
          tabs={[
            { name: "Home", href: "/" },
            ...countries.map(({ name, href }) => ({ name, href })),
          ]}
        />
        {children}
        <PhotoCredits />
      </body>
    </html>
  );
}
