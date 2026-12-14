import Link from "next/link";
import { collections } from "@/data/collections";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";
import { RevealImage } from "@/components/ui/RevealImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

// Each collection gets its own footprint so the grid reads as an editorial spread.
const layout = [
  { wrap: "lg:col-span-7", image: "aspect-[4/5] sm:aspect-[5/4] lg:aspect-[7/6]", from: "left" as const },
  { wrap: "lg:col-span-5 lg:mt-40", image: "aspect-[4/5]", from: "bottom" as const },
  { wrap: "lg:col-span-5 lg:-mt-24", image: "aspect-[4/5] lg:aspect-[5/6]", from: "bottom" as const },
  { wrap: "lg:col-span-7 lg:mt-16", image: "aspect-[4/5] sm:aspect-[16/11]", from: "right" as const },
];

export function FeaturedCollections() {
  return (
    <section aria-labelledby="collections-title" className="bg-white py-24 sm:py-32 lg:py-40">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Featured Collections"
          title={
            <span id="collections-title">
              Rooms, <em>composed</em>
            </span>
          }
          intro="Four families of furniture, each designed around a room and the rituals that happen in it."
          action={
            <ButtonLink href="/shop" variant="outline">
              Shop all
            </ButtonLink>
          }
        />

        <div className="mt-16 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:mt-24 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-0">
          {collections.map((collection, i) => (
            <article key={collection.slug} className={cn("group", layout[i].wrap)}>
              <Link href={collection.href} className="block">
                <div className="overflow-hidden">
                  <RevealImage
                    src={collection.image}
                    alt={collection.title}
                    from={layout[i].from}
                    sizes="(min-width: 1024px) 55vw, (min-width: 640px) 50vw, 100vw"
                    className={cn("w-full", layout[i].image)}
                    imageClassName="transition-transform duration-[1.6s] ease-luxe group-hover:scale-[1.05]"
                  />
                </div>
                <Reveal className="mt-6 flex items-start justify-between gap-6">
                  <div>
                    <p className="eyebrow mb-3 text-taupe">{collection.kicker}</p>
                    <h3 className="display text-3xl sm:text-4xl">{collection.title}</h3>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-espresso/65">{collection.description}</p>
                  </div>
                  <span
                    className="mt-8 grid size-12 shrink-0 place-items-center rounded-full border border-line-strong transition-all duration-500 ease-luxe group-hover:border-espresso group-hover:bg-espresso group-hover:text-ivory"
                    aria-hidden
                  >
                    →
                  </span>
                </Reveal>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
