import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { TestimonialsCarousel } from "@/components/landing/TestimonialsCarousel";
import { Footer } from "@/components/landing/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <TestimonialsCarousel />
      <Footer />
    </main>
  );
}
