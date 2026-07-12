import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { PlanBuilder } from "@/components/site/PlanBuilder";
import { FixedPlans } from "@/components/site/FixedPlans";
import { Portfolio } from "@/components/site/Portfolio";
import { WhyUs } from "@/components/site/WhyUs";
import { FinalCTA } from "@/components/site/FinalCTA";
import { Footer } from "@/components/site/Footer";
import { MobileStickyBar } from "@/components/site/MobileStickyBar";
import { WhatsAppFAB } from "@/components/site/WhatsAppFAB";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <main className="relative z-10 min-h-screen text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <PlanBuilder />
      <FixedPlans />
      <Portfolio />
      <WhyUs />
      <FinalCTA />
      <Footer />
      <MobileStickyBar />
      <WhatsAppFAB />
    </main>
  );
}
