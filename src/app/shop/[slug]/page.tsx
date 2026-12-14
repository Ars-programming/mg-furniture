import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProduct, getRelatedProducts, products } from "@/data/products";
import { CATEGORIES } from "@/lib/types";
import { siteUrl } from "@/lib/site";
import { ProductExperience, ProductExperienceFromUrl } from "@/components/product/ProductExperience";
import { DimensionsPanel } from "@/components/product/DimensionsPanel";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Piece not found" };
  return {
    title: product.name,
    description: `${product.tagline} ${product.description.split(". ")[0]}.`,
    alternates: { canonical: `/shop/${product.slug}` },
    openGraph: {
      title: `${product.name} | M&G Furniture`,
      description: product.tagline,
      images: [{ url: `${product.colors[0].image}?w=1200&h=630&fit=crop&q=75`, width: 1200, height: 630 }],
    },
  };
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = CATEGORIES.find((c) => c.slug === product.category)!;
  const related = getRelatedProducts(product);
  const story = product.gallery[product.gallery.length - 1];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.colors.map((color) => color.image),
    sku: product.id,
    brand: { "@type": "Brand", name: "M&G Furniture" },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: product.price,
      availability: "https://schema.org/PreOrder",
      url: `${siteUrl}/shop/${product.slug}`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="container-luxe pt-6 pb-20 sm:pt-8 lg:pb-28">
        <nav aria-label="Breadcrumb" className="mb-8 text-[0.68rem] tracking-[0.14em] text-espresso/55 uppercase">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-espresso">Home</Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/shop" className="hover:text-espresso">Shop</Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={`/shop?category=${category.slug}`} className="hover:text-espresso">{category.label}</Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-espresso">{product.name}</li>
          </ol>
        </nav>

        <Suspense fallback={<ProductExperience product={product} />}>
          <ProductExperienceFromUrl product={product} />
        </Suspense>
      </div>

      {/* Editorial band */}
      <section aria-label="Design notes" className="relative overflow-hidden bg-espresso text-ivory">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[380px] lg:min-h-[620px]">
            <Image src={story} alt={`${product.name} in an interior`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="flex items-center px-6 py-16 sm:px-12 lg:px-20">
            <Reveal>
              <p className="eyebrow mb-6 text-taupe">Design notes</p>
              <blockquote className="display text-3xl leading-snug sm:text-[2.6rem]">
                “{product.tagline} We drew {product.name.split(" ")[0]} again and again until nothing could be
                taken away.”
              </blockquote>
              <p className="mt-8 text-xs tracking-[0.2em] text-ivory/60 uppercase">
                {product.designer} · Designer
              </p>
              <ul className="mt-10 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <li key={tag}>
                    <Link
                      href={`/shop?q=${encodeURIComponent(tag)}`}
                      className="block border border-ivory/25 px-3 py-1.5 text-[0.65rem] tracking-[0.15em] uppercase transition-colors hover:border-ivory hover:bg-ivory hover:text-espresso"
                    >
                      {tag}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <DimensionsPanel product={product} />
      <RelatedProducts products={related} categoryHref={`/shop?category=${category.slug}`} />
    </>
  );
}
