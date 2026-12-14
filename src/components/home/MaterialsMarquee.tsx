const materials = [
  "American Walnut",
  "Belgian Linen",
  "Full-Grain Leather",
  "European Oak",
  "Wool Bouclé",
  "Brushed Brass",
  "Travertine",
  "Cotton Velvet",
];

export function MaterialsMarquee() {
  const row = materials.map((material) => (
    <span key={material} className="flex items-center gap-10 pr-10">
      <span className="font-display text-3xl whitespace-nowrap italic sm:text-5xl">{material}</span>
      <span className="size-1.5 rotate-45 bg-taupe" />
    </span>
  ));

  return (
    <section aria-label="Our materials" className="overflow-hidden border-y border-line py-8 sm:py-10">
      <p className="sr-only">{materials.join(", ")}</p>
      <div className="flex w-max animate-marquee text-espresso/80" aria-hidden>
        <div className="flex">{row}</div>
        <div className="flex">{row}</div>
      </div>
    </section>
  );
}
