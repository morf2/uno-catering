import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import PackagesSection from "@/components/PackagesSection";
import GallerySection from "@/components/GallerySection";
import AdvantagesSection from "@/components/AdvantagesSection";
import MenuSection from "@/components/MenuSection";
import ConditionsSection from "@/components/ConditionsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />

      <Hero />

      <AboutSection />

      <PackagesSection />

      <GallerySection />

      <AdvantagesSection />

      <MenuSection />

      <ConditionsSection />

      <Footer />
    </main>
  );
}