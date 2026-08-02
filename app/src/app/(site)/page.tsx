import { JsonLd } from "@/components/site/JsonLd";
import { HeroSlider } from "@/components/site/home/HeroSlider";
import { Partners } from "@/components/site/home/Partners";
import { StatsSection } from "@/components/site/home/StatsSection";
import { WhyRakan } from "@/components/site/home/WhyRakan";
import { ProductsGrid } from "@/components/site/home/ProductsGrid";
import { LatestBanner } from "@/components/site/home/LatestBanner";
import { Protection } from "@/components/site/home/Protection";
import { Steps } from "@/components/site/home/Steps";
import { PromoAppBanner } from "@/components/site/home/PromoAppBanner";
import { HomeNews } from "@/components/site/home/HomeNews";
import { Testimonials } from "@/components/site/home/Testimonials";
import { site } from "@/lib/site";
import { mobileAppJsonLd, pageOpenGraph } from "@/lib/seo";
import type { Metadata } from "next";

export const revalidate = 300;

/**
 * Beranda menetapkan kanoniknya sendiri ("/") — root layout sengaja TIDAK punya
 * canonical (lihat app/layout.tsx), jadi tanpa blok ini "/" tak beremit
 * rel=canonical dan Lighthouse/verify:headers menandainya. openGraph diset lewat
 * pageOpenGraph agar gambar OG bawaan tidak hilang (lihat lib/seo.ts).
 */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: pageOpenGraph("/", { title: "RakanPay — Bisnis pulsa yang berjalan mulus" }),
};

export default function Home() {
  return (
    <>
      <HeroSlider />
      <Partners />
      <StatsSection />
      <WhyRakan />
      <ProductsGrid />
      <LatestBanner />
      <Protection />
      <Steps />
      <PromoAppBanner />
      <HomeNews />
      <Testimonials />
      <JsonLd data={mobileAppJsonLd(site.playStoreUrl)} />
    </>
  );
}
