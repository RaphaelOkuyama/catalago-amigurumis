import { HeroSection } from "@/components/hero-section";
import { ProductVitrine } from "@/components/product-vitrine";
import { CustomOrdersSection } from "@/components/custom-orders-section";
import { AboutSection } from "@/components/about-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProductVitrine />
      <CustomOrdersSection />
      <AboutSection />
    </>
  );
}
