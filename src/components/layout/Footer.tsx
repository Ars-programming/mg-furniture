import Link from "next/link";
import { CATEGORIES } from "@/lib/types";
import { Wordmark } from "./Wordmark";

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All Furniture" },
      { href: "/shop?view=new", label: "New Arrivals" },
      { href: "/shop?view=bestsellers", label: "Bestsellers" },
      { href: "/shop?view=sale", label: "The Winter Edit" },
    ],
  },
  {
    title: "Categories",
    links: CATEGORIES.slice(0, 6).map((category) => ({
      href: `/shop?category=${category.slug}`,
      label: category.label,
    })),
  },
  {
    title: "The House",
    links: [
      { href: "/about", label: "Our Story" },
      { href: "/about#principles", label: "Design Principles" },
      { href: "/about#craft", label: "Craftsmanship" },
      { href: "/about#materials", label: "Materials" },
    ],
  },
];

const services = [
  "White-glove delivery and installation",
  "Ten-year frame guarantee",
  "Fabric and finish samples",
  "Complimentary design consultation",
];

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-espresso text-ivory">
      <div className="container-luxe pt-20 pb-10 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Wordmark className="items-start text-ivory" />
            <p className="mt-8 max-w-xs font-display text-2xl leading-snug text-ivory/85 italic">
              Furniture made slowly, to be lived with for a lifetime.
            </p>
            <ul className="mt-10 space-y-2 text-xs text-ivory/55">
              {services.map((service) => (
                <li key={service} className="flex items-center gap-3">
                  <span className="h-px w-4 bg-taupe" aria-hidden />
                  {service}
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8 lg:pl-12">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="eyebrow mb-6 text-taupe">{column.title}</h2>
                <ul className="space-y-3 text-sm text-ivory/80">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="link-underline transition-colors hover:text-ivory">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div
          aria-hidden
          className="pointer-events-none mt-20 select-none text-center font-display text-[24vw] leading-[0.75] font-light tracking-tight text-ivory/[0.06] before:content-['M'] after:content-['G'] lg:mt-24 lg:text-[18vw]"
        >
          <span className="italic before:content-['&']" />
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-ivory/15 pt-8 text-[0.7rem] tracking-wide text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 M&amp;G Furniture. All rights reserved.</p>
          <p>Designed in Milan · Made in European workshops</p>
        </div>
      </div>
    </footer>
  );
}
