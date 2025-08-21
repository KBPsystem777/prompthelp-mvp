import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { FeatureCardsSection } from "@/components/sections/feature-cards-section";
import { FeaturedSection } from "@/components/sections/featured-section";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 overflow-x-hidden">
        <HeroSection />
        <FeatureCardsSection />
        <FeaturedSection />
      </main>
      <Footer />
    </div>
  );
}
