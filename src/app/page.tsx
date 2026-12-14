import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { BrandIntro } from "@/components/home/BrandIntro";
import { MaterialsMarquee } from "@/components/home/MaterialsMarquee";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { Bestsellers } from "@/components/home/Bestsellers";
import { Campaign } from "@/components/home/Campaign";
import { Philosophy } from "@/components/home/Philosophy";
import { NewArrivals } from "@/components/home/NewArrivals";
import { Inspiration } from "@/components/home/Inspiration";
import { Newsletter } from "@/components/home/Newsletter";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <MaterialsMarquee />
      <FeaturedCollections />
      <Bestsellers />
      <Campaign />
      <Philosophy />
      <NewArrivals />
      <Inspiration />
      <Newsletter />
    </>
  );
}
