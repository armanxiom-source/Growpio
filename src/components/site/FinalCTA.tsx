import { site } from "@/lib/site-config";
import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./Reveal";

export function FinalCTA() {
  return (
    <section className="relative py-24 md:py-32 bg-hero">
      <div className="mx-auto max-w-4xl px-5 md:px-8 text-center">
        <Reveal>
          <h2 className="font-display font-extrabold text-4xl md:text-6xl">
            Ready to Dominate <span className="text-primary">{site.city}</span> Real Estate?
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Build a plan in 60 seconds. Get a real quote. Start shooting this week.
          </p>
          <div className="mt-8 flex justify-center">
            <MagneticButton href="#builder">Start Building Your Plan →</MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
