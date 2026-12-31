"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { name: string; href: string };
type CountryItem = Item & { sections: Item[] };

export function SiteNav({ countries }: { countries: CountryItem[] }) {
  return <NavLinks countries={countries} pathname={usePathname()} />;
}

export function NavLinks({
  countries,
  pathname,
}: {
  countries: CountryItem[];
  pathname: string;
}) {
  const country = countries.find(
    ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
  );

  return (
    <>
      <nav
        aria-label="Main"
        className="sticky top-0 z-20 flex h-14 items-center justify-between gap-6 bg-ivory px-[clamp(1.25rem,4vw,3.5rem)] whitespace-nowrap"
      >
        <Link href="/" className="font-serif text-xl font-semibold">
          Places Around the World
        </Link>
        <ul className="flex gap-6 text-sm">
          {countries.map((item) => (
            <li key={item.href}>
              <NavLink
                item={item}
                active={item === country}
                pathname={pathname}
              />
            </li>
          ))}
        </ul>
      </nav>
      {country && (
        <nav aria-label={country.name}>
          <ul className="flex gap-6 overflow-x-auto px-[clamp(1.25rem,4vw,3.5rem)] pt-1 pb-4 text-sm whitespace-nowrap">
            {country.sections.map((item) => (
              <li key={item.href}>
                <NavLink
                  item={item}
                  active={pathname === item.href}
                  pathname={pathname}
                />
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}

function NavLink({
  item,
  active,
  pathname,
}: {
  item: Item;
  active: boolean;
  pathname: string;
}) {
  return (
    <Link
      href={item.href}
      aria-current={
        pathname === item.href ? "page" : active ? "true" : undefined
      }
      className={`quiet-link ${active ? "text-terracotta" : ""}`}
    >
      {item.name}
    </Link>
  );
}
