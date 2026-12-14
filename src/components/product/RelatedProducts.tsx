import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

export function RelatedProducts({ products, categoryHref }: { products: Product[]; categoryHref: string }) {
  if (products.length === 0) return null;
  return (
    <section aria-labelledby="related-title" className="container-luxe py-24 sm:py-32">
      <SectionHeading
        eyebrow="Complete the room"
        title={
          <span id="related-title">
            You may <em>also like</em>
          </span>
        }
        action={
          <ButtonLink href={categoryHref} variant="ghost">
            View the category
          </ButtonLink>
        }
      />
      <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
        {products.map((product, i) => (
          <Reveal as="li" key={product.id} delay={i * 0.08}>
            <ProductCard product={product} sizes="(min-width: 1024px) 23vw, 46vw" />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
