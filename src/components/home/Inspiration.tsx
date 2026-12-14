import { inspiration } from "@/data/collections";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";
import { RevealImage } from "@/components/ui/RevealImage";
import { SectionHeading } from "@/components/ui/SectionHeading";

const spots = [
  { wrap: "md:col-span-7 md:row-span-2", image: "aspect-[4/5] md:aspect-auto md:h-full md:min-h-[640px]" },
  { wrap: "md:col-span-5", image: "aspect-[4/3]" },
  { wrap: "md:col-span-5", image: "aspect-[4/3]" },
  { wrap: "md:col-span-4", image: "aspect-[3/4]" },
  { wrap: "md:col-span-8", image: "aspect-[4/3] md:aspect-[16/10]" },
];

export function Inspiration() {
  return (
    <section id="journal" aria-labelledby="journal-title" className="container-luxe py-24 sm:py-32 lg:py-40">
      <SectionHeading
        eyebrow="The Journal"
        title={
          <span id="journal-title">
            Interiors <em>we love</em>
          </span>
        }
        intro="A curated look inside the homes of clients, architects and friends who live with M&G."
      />

      <div className="mt-16 grid gap-x-6 gap-y-12 md:grid-cols-12 md:gap-y-10 lg:mt-20 lg:gap-x-10">
        {inspiration.map((story, i) => (
          <article key={story.title} className={cn("group flex flex-col", spots[i].wrap)}>
            <div className="relative flex-1 overflow-hidden">
              <RevealImage
                src={story.image}
                alt={story.title}
                sizes={i === 0 || i === 4 ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 40vw, 100vw"}
                className={cn("w-full", spots[i].image)}
                imageClassName="transition-transform duration-[1.6s] ease-luxe group-hover:scale-[1.04]"
                delay={(i % 2) * 0.1}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-4 bg-ivory/95 p-6 opacity-0 transition-all duration-700 ease-luxe group-hover:translate-y-0 group-hover:opacity-100 lg:block">
                <p className="max-w-md text-sm leading-relaxed text-espresso/80">{story.excerpt}</p>
              </div>
            </div>
            <Reveal className="mt-5 flex items-baseline justify-between gap-4">
              <h3 className="font-display text-2xl leading-tight sm:text-[1.75rem]">{story.title}</h3>
              <p className="shrink-0 text-[0.65rem] tracking-[0.18em] text-taupe uppercase">{story.location}</p>
            </Reveal>
            <p className="mt-2 text-sm leading-relaxed text-espresso/65 lg:hidden">{story.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
