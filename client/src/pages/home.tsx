import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { Experiences } from "@/components/home/Experiences";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhyChoose } from "@/components/home/WhyChoose";
import { EarnIncome } from "@/components/home/EarnIncome";
import { Footer } from "@/components/layout/Footer";
import { FloatingCTA } from "@/components/ui/FloatingCTA";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <div className="relative">
          <Hero />
          <Stats />
        </div>
        <Experiences />
        <HowItWorks />
        <WhyChoose />
        <EarnIncome />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
