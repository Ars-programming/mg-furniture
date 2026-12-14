import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopCatalog } from "@/components/shop/ShopCatalog";

export const metadata: Metadata = {
  title: "Shop the Collection",
  description:
    "Sofas, armchairs, dining tables, beds and storage in solid walnut, oak, linen and leather. Browse the full M&G Furniture collection.",
  alternates: { canonical: "/shop" },
};

function CatalogFallback() {
  return (
    <div className="container-luxe pt-14 pb-24 sm:pt-20 lg:pt-24" aria-busy="true" aria-label="Loading the collection">
      <div className="h-3 w-16 bg-sand" />
      <div className="mt-6 h-16 w-2/3 max-w-xl bg-sand sm:h-24" />
      <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i}>
            <div className="aspect-[4/5] animate-pulse bg-sand motion-reduce:animate-none" />
            <div className="mt-4 h-5 w-2/3 bg-sand" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<CatalogFallback />}>
      <ShopCatalog />
    </Suspense>
  );
}
