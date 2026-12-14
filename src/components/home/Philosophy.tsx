import { img } from "@/data/images";
import { Reveal } from "@/components/ui/Reveal";
import { RevealImage } from "@/components/ui/RevealImage";

const principles = [
  {
    number: "01",
    title: "Form follows life",
    body: "We begin with how a piece will be used: the height of an elbow, the reach to a cup, the way light falls on a seat at four o'clock.",
  },
  {
    number: "02",
    title: "Honest materials",
    body: "Solid timber, full-grain leather and natural textiles, chosen to age gracefully and repaired rather than replaced.",
  },
  {
    number: "03",
    title: "Made to order",
    body: "Nothing waits in a warehouse. Each piece is cut, joined and upholstered for the home it is going to.",
  },
];

export function Philosophy() {
  return (
    <section aria-labelledby="philosophy-title" className="relative overflow-hidden bg-sand py-24 sm:py-32 lg:py-44">
      <div className="container-luxe grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="relative order-2 lg:order-1 lg:col-span-5">
          <RevealImage
            src={img.woodCurves}
            alt="Curved timber walls sweeping around a stair"
            sizes="(min-width: 1024px) 38vw, 90vw"
            className="aspect-[4/5] w-[82%]"
            from="left"
          />
          <div className="absolute right-0 -bottom-12 w-[46%] border-[10px] border-sand bg-sand">
            <RevealImage
              src={img.shadowCurtain}
              alt="Afternoon light falling through a sheer curtain"
              sizes="(min-width: 1024px) 20vw, 45vw"
              className="aspect-[3/4] w-full"
              delay={0.3}
            />
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="eyebrow mb-6 text-walnut">Design Philosophy</p>
            <h2 id="philosophy-title" className="display text-[2.6rem] sm:text-5xl lg:text-[4.5rem]">
              Less, <em>but</em> <br className="hidden sm:block" />
              made to last
            </h2>
          </Reveal>
          <ol className="mt-14 space-y-0 lg:mt-20">
            {principles.map((principle, i) => (
              <Reveal key={principle.number} as="li" delay={i * 0.1}>
                <div className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-espresso/20 py-8 sm:grid-cols-[5rem_1fr_1.2fr] sm:gap-8">
                  <span className="font-display text-xl text-walnut italic">{principle.number}</span>
                  <h3 className="font-display text-2xl leading-tight sm:text-[1.7rem]">{principle.title}</h3>
                  <p className="col-start-2 text-sm leading-relaxed text-espresso/70 sm:col-start-3">{principle.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
