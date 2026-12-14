import { img } from "@/data/images";
import { Reveal } from "@/components/ui/Reveal";
import { RevealImage } from "@/components/ui/RevealImage";
import { ButtonLink } from "@/components/ui/Button";

const facts = [
  { value: "1998", label: "Founded in Milan" },
  { value: "42", label: "Master artisans" },
  { value: "100%", label: "FSC-certified timber" },
];

export function BrandIntro() {
  return (
    <section aria-labelledby="intro-title" className="container-luxe py-24 sm:py-32 lg:py-44">
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow mb-10 flex items-center gap-4 text-walnut">
              <span className="h-px w-10 bg-walnut" aria-hidden /> The House of M&amp;G
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 id="intro-title" className="display text-[2.4rem] leading-[1.08] sm:text-5xl lg:text-[3.9rem]">
              We design furniture the way architects design buildings: with{" "}
              <em className="text-walnut">proportion</em>, honest materials and the patience to get every joint
              right.
            </h2>
          </Reveal>
          <Reveal delay={0.2} className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-16">
            <p className="text-[0.95rem] leading-relaxed text-espresso/75">
              Founded by Marco and Giulia Ferrante in a small Milanese workshop, M&amp;G has grown into a house of
              designers, joiners and upholsterers who still work side by side.
            </p>
            <div>
              <p className="text-[0.95rem] leading-relaxed text-espresso/75">
                Every piece is made to order, so nothing is wasted and everything is made for someone.
              </p>
              <ButtonLink href="/about" variant="ghost" className="mt-6">
                Discover our story
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-4 lg:col-start-9">
          <RevealImage
            src={img.stillLife}
            alt="A sculptural ceramic lamp and stacked books on a pale console"
            sizes="(min-width: 1024px) 30vw, 90vw"
            className="aspect-[3/4] w-full lg:mt-24"
          />
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-8">
            {facts.map((fact, i) => (
              <Reveal key={fact.label} delay={0.1 * i}>
                <dt className="sr-only">{fact.label}</dt>
                <dd className="font-display text-4xl leading-none lg:text-5xl">{fact.value}</dd>
                <dd className="mt-2 text-[0.65rem] leading-snug tracking-wide text-espresso/60 uppercase">
                  {fact.label}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
