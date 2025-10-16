import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProductGallery } from "@/components/ProductGallery";
import { BrandStory } from "@/components/BrandStory";
import { CraftSection } from "@/components/CraftSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <ProductGallery />
        <BrandStory />
        <CraftSection />
      </main>
      <Footer />
    </div>
  );
}
