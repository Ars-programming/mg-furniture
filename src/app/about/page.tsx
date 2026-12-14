import type { Metadata } from "next";
import Image from "next/image";
import { img, p } from "@/data/images";
import { Reveal } from "@/components/ui/Reveal";
import { RevealImage } from "@/components/ui/RevealImage";
import { ButtonLink } from "@/components/ui/Button";
import { CraftProcess } from "@/components/about/CraftProcess";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Since 1998, M&G Furniture has designed and made architectural furniture by hand in Milan. Discover our philosophy, design principles, craftsmanship and materials.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Proportion before decoration",
    body: "A piece is right when its proportions are right. We draw at full scale, build prototypes and live with them before a design is released.",
  },
  {
    title: "Nothing hidden",
    body: "Joints are made to be seen. Fixings are concealed only when they would distract. The inside of a drawer is finished as carefully as the front.",
  },
  {
    title: "Comfort is engineered",
    body: "Seat depths, back angles and cushion densities are tuned over hundreds of hours of sitting. Softness should never come at the cost of support.",
  },
  {
    title: "Built to be repaired",
    body: "We design for a second and third life: reupholstery, refinishing and replacement parts remain available for every piece we have ever made.",
  },
];

const materials = [
  {
    name: "American Walnut",
    origin: "Pennsylvania, USA",
    image: img.craftShavings,
    body: "Dense, dark and deeply figured. Selected board by board and finished with hardwax oil to deepen with age.",
  },
  {
    name: "European Oak",
    origin: "Slavonia, Croatia",
    image: img.craftDetail,
    body: "Slow-grown, straight-grained oak from certified forests, air-dried for a year before it reaches the bench.",
  },
  {
    name: "Belgian Linen",
    origin: "Flanders, Belgium",
    image: p.sofaDetail,
    body: "Woven from flax grown along the North Sea coast, washed for a soft hand that relaxes beautifully with use.",
  },
  {
    name: "Full-Grain Leather",
    origin: "Tuscany, Italy",
    image: p.chairClubCognac,
    body: "Vegetable-tanned in Santa Croce sull'Arno. Untreated surfaces that record a life of use as patina.",
  },
  {
    name: "Wool Bouclé",
    origin: "Biella, Italy",
    image: p.chairChestnut,
    body: "A looped, wool-rich yarn that catches light and shadow, giving sculptural forms their soft, tactile surface.",
  },
  {
    name: "Brushed Brass",
    origin: "Lombardy, Italy",
    image: p.tableBrass,
    body: "Solid brass, brushed by hand and left unlacquered so it warms to a quiet golden tone over time.",
  },
];

const milestones = [
  { year: "1998", text: "Marco and Giulia Ferrante open a two-person workshop in Brera, Milan." },
  { year: "2006", text: "The Varro table is shown in Milan and becomes the house's signature piece." },
  { year: "2015", text: "A new atelier opens in Brianza, bringing joinery and upholstery under one roof." },
  { year: "2026", text: "Forty-two artisans, one principle: furniture made slowly, to last a lifetime." },
];

export default function AboutPage() {
  return (
    <>
      {/* Opening */}
      <section className="container-luxe pt-14 pb-24 sm:pt-20 lg:pt-28 lg:pb-36">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow mb-8 flex items-center gap-4 text-walnut">
                <span className="h-px w-10 bg-walnut" aria-hidden /> Our Story
              </p>
              <h1 className="display text-[3.4rem] leading-[0.92] sm:text-[5.5rem] lg:text-[7.2rem]">
                Made slowly, <br />
                <em className="font-light text-walnut">meant to last</em>
              </h1>
            </Reveal>
            <Reveal delay={0.15} className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-16 lg:max-w-2xl">
              <p className="text-[0.95rem] leading-relaxed text-espresso/75">
                M&amp;G began in 1998 as a small workshop in Milan&apos;s Brera district, where Marco Ferrante, a
                joiner, and Giulia Ferrante, an architect, made furniture for the apartments Giulia was designing.
              </p>
              <p className="text-[0.95rem] leading-relaxed text-espresso/75">
                Nearly three decades later, the house still works the same way: designers and makers side by side,
                every piece made to order for the home it will live in.
              </p>
            </Reveal>
          </div>
          <div className="relative lg:col-span-5">
            <RevealImage
              src={img.woodSpiral}
              alt="A spiral of curved timber rising through an architectural interior"
              sizes="(min-width: 1024px) 40vw, 100vw"
              preload
              className="aspect-[4/5] w-full lg:aspect-[3/4]"
            />
            <p className="mt-4 text-[0.65rem] tracking-[0.18em] text-taupe uppercase">
              Timber, light and proportion: the beginning of every design
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section aria-labelledby="philosophy-title" className="bg-espresso py-24 text-ivory sm:py-32 lg:py-44">
        <div className="container-luxe">
          <Reveal className="mx-auto max-w-5xl text-center">
            <p id="philosophy-title" className="eyebrow mb-10 text-taupe">
              Our Philosophy
            </p>
            <p className="display text-[2.2rem] leading-[1.15] sm:text-5xl lg:text-[4rem]">
              “A chair is a small building. It should be as carefully proportioned, as honestly made and as{" "}
              <em className="text-taupe">quietly generous</em> as the rooms it lives in.”
            </p>
            <p className="mt-10 text-xs tracking-[0.2em] text-ivory/60 uppercase">Giulia Ferrante · Co-founder</p>
          </Reveal>
        </div>
      </section>

      {/* Principles */}
      <section id="principles" aria-labelledby="principles-title" className="scroll-mt-24 py-24 sm:py-32 lg:py-40">
        <div className="container-luxe grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[120px]">
              <Reveal>
                <p className="eyebrow mb-6 text-walnut">Design Principles</p>
                <h2 id="principles-title" className="display text-[2.6rem] sm:text-5xl lg:text-6xl">
                  Four rules we <em>never</em> break
                </h2>
              </Reveal>
              <RevealImage
                src={img.galleryHall}
                alt="A calm, light-filled architectural interior with oak floors"
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="mt-12 aspect-[5/4] w-full"
              />
            </div>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {principles.map((principle, i) => (
              <Reveal as="li" key={principle.title} className="border-t border-line py-10 first:border-t-0 first:pt-0 lg:py-14">
                <span className="font-display text-6xl leading-none text-walnut/80 italic lg:text-7xl">0{i + 1}</span>
                <h3 className="display mt-6 text-3xl sm:text-4xl">{principle.title}</h3>
                <p className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-espresso/70">{principle.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Craft */}
      <section id="craft" aria-labelledby="craft-title" className="scroll-mt-16 bg-sand">
        <div className="relative h-[70vh] min-h-[440px] overflow-hidden">
          <Image
            src={img.craftWorkshop}
            alt="A joiner at work among timber in the M&G atelier"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-espresso/45" />
          <div className="container-luxe relative flex h-full items-end pb-14 text-ivory lg:pb-20">
            <Reveal className="max-w-3xl">
              <p className="eyebrow mb-6 text-ivory/75">Craftsmanship</p>
              <h2 id="craft-title" className="display text-[2.8rem] leading-[0.98] sm:text-6xl lg:text-[5.5rem]">
                Two hundred hours, <em className="font-light">one chair</em>
              </h2>
            </Reveal>
          </div>
        </div>
        <CraftProcess />
      </section>

      {/* Materials */}
      <section id="materials" aria-labelledby="materials-title" className="scroll-mt-24 py-24 sm:py-32 lg:py-40">
        <div className="container-luxe">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow mb-6 text-walnut">Materials</p>
              <h2 id="materials-title" className="display text-[2.6rem] sm:text-5xl lg:text-[4.25rem]">
                Chosen to <em>age beautifully</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
              <p className="text-[0.95rem] leading-relaxed text-espresso/70">
                We work with a small circle of growers, weavers and tanners, most within a day&apos;s drive of
                the atelier. Every material is traceable to its source.
              </p>
            </Reveal>
          </div>

          <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
            {materials.map((material, i) => (
              <li key={material.name} className={i % 3 === 1 ? "lg:mt-20" : i % 3 === 2 ? "lg:mt-10" : undefined}>
                <RevealImage
                  src={material.image}
                  alt={material.name}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="aspect-[4/5] w-full"
                  delay={(i % 3) * 0.1}
                />
                <Reveal className="mt-6">
                  <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                    <h3 className="font-display text-[1.75rem]">{material.name}</h3>
                    <p className="text-[0.62rem] tracking-[0.18em] text-taupe uppercase">{material.origin}</p>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-espresso/70">{material.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Milestones */}
      <section aria-labelledby="milestones-title" className="border-t border-line bg-white py-24 sm:py-32">
        <div className="container-luxe">
          <Reveal>
            <h2 id="milestones-title" className="eyebrow mb-14 text-walnut">
              Milestones
            </h2>
          </Reveal>
          <ol className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {milestones.map((milestone, i) => (
              <Reveal as="li" key={milestone.year} delay={i * 0.1} className="border-t border-espresso/30 pt-6">
                <p className="display text-6xl lg:text-7xl">{milestone.year}</p>
                <p className="mt-5 max-w-xs text-sm leading-relaxed text-espresso/70">{milestone.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Closing */}
      <section className="relative isolate overflow-hidden bg-espresso text-ivory">
        <div className="absolute inset-0 -z-10">
          <Image
            src={img.concreteStair}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-45"
          />
        </div>
        <div className="container-luxe flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
          <Reveal>
            <p className="eyebrow mb-8 text-ivory/70">The Collection</p>
            <h2 className="display text-[2.8rem] leading-[0.98] sm:text-6xl lg:text-[5.5rem]">
              Find the piece <br /> <em className="font-light">you&apos;ll keep</em>
            </h2>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <ButtonLink href="/shop" variant="light">
                Explore the collection
              </ButtonLink>
              <ButtonLink href="/shop?view=new" variant="outline" className="border-ivory/60 text-ivory hover:bg-ivory hover:text-espresso">
                New arrivals
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
