import { img } from "@/data/images";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";
import { RevealImage } from "@/components/ui/RevealImage";

const steps = [
  {
    title: "Drawing",
    body: "Every design begins as a full-scale drawing on paper, refined until each curve and edge feels inevitable.",
    image: img.craftCarving,
  },
  {
    title: "Selecting",
    body: "Boards are chosen by eye and hand for grain, colour and stability, then matched so a piece reads as one tree.",
    image: img.craftTools,
  },
  {
    title: "Joining",
    body: "Mortise and tenon, dovetails and bridle joints are cut and fitted by hand. No joint relies on glue alone.",
    image: img.craftChisel,
  },
  {
    title: "Finishing",
    body: "Surfaces are scraped, sanded through six grits and finished with natural oils that protect without plastic sheen.",
    image: img.craftBench,
  },
];

export function CraftProcess() {
  return (
    <div className="container-luxe py-24 sm:py-32">
      <div className="grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="max-w-sm font-display text-2xl leading-snug sm:text-3xl">
            Our makers train for seven years before they build a piece on their own. Each one signs the work they
            finish.
          </p>
        </Reveal>
      </div>
      <ol className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title} className={cn(i % 2 === 1 && "lg:mt-24")}>
            <RevealImage
              src={step.image}
              alt={`${step.title} in the M&G atelier`}
              sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 100vw"
              className={cn("w-full", i % 2 === 0 ? "aspect-[3/4]" : "aspect-square")}
              delay={i * 0.08}
            />
            <Reveal className="mt-6">
              <p className="font-display text-lg text-walnut italic">Step {String(i + 1).padStart(2, "0")}</p>
              <h3 className="display mt-1 text-3xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-espresso/70">{step.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
