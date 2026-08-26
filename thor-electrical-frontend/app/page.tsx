import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { ServicesSection } from "@/components/sections/services";
import { TestimonialSection } from "@/components/sections/testimonial";
import { GallerySection } from "@/components/sections/gallery";
import { CtaSection } from "@/components/sections/cta";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <HeroSection />
      <main>
        <AboutSection />
        <ServicesSection />
        <TestimonialSection />
        <GallerySection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
