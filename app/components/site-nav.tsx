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
    <div className="sticky top-0 z-20 bg-ivory/95 backdrop-blur-sm">
      <nav
        aria-label="Main"
        className="wrap flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-4"
      >
        <Link href="/" className="font-serif text-2xl font-semibold">
          Places Around the World
        </Link>
        <ul className="flex gap-6">
          {[{ name: "Home", href: "/" }, ...countries].map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : item === country;
            return (
              <li key={item.href}>
                <NavLink item={item} active={active} pathname={pathname} />
              </li>
            );
          })}
        </ul>
      </nav>
      {country && (
        <nav aria-label={country.name} className="bg-sand">
          <ul className="wrap flex gap-6 overflow-x-auto py-2.5 text-sm whitespace-nowrap">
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
    </div>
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
      className={`underline-offset-8 hover:underline ${active ? "text-terracotta underline" : ""}`}
    >
      {item.name}
    </Link>
  );
}
