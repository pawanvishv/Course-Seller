import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { LearningOutcomes } from "@/components/landing/LearningOutcomes";
import { Curriculum } from "@/components/landing/Curriculum";
import { Instructor } from "@/components/landing/Instructor";
import { Testimonials } from "@/components/landing/Testimonials";
import { Pricing } from "@/components/landing/Pricing";
import { FAQ } from "@/components/landing/FAQ";
import { Footer } from "@/components/landing/Footer";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col w-full font-sans bg-background selection:bg-accent selection:text-accent-foreground">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <LearningOutcomes />
        <Curriculum />
        <Instructor />
        <Testimonials />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
