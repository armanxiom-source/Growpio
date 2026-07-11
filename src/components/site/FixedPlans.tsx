import { Check } from "lucide-react";
import { fixedPlans } from "@/lib/site-config";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

export function FixedPlans() {
  return (
    <section id="plans" className="relative py-20 md:py-28 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs text-primary">
            Fixed Monthly Plans
          </div>
          <h2 className="mt-5 font-display font-extrabold text-4xl md:text-6xl">
            Ready-Made Packages
          </h2>
          <p className="mt-4 text-muted-foreground">
            Comprehensive plans for every stage of your real estate brand.
          </p>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-3 gap-5 md:gap-6">
          {fixedPlans.map((p, i) => {
            const popular = p.badge === "Most Popular";
            return (
              <Reveal key={p.name} delay={i * 80}>
                <div
                  className={cn(
                    "relative card-surface rounded-2xl p-6 md:p-8 h-full flex flex-col transition-all duration-300 hover:-translate-y-1",
                    popular && "border-primary/60 glow-ring md:scale-[1.03]",
                  )}
                >
                  {p.badge && (
                    <span
                      className={cn(
                        "absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold",
                        popular
                          ? "bg-primary text-primary-foreground"
                          : "bg-surface-2 text-primary border border-primary/40",
                      )}
                    >
                      {p.badge}
                    </span>
                  )}
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    Plan {String.fromCharCode(65 + i)}
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-extrabold">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="tabular text-5xl font-extrabold text-primary">
                      ₹{p.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-sm text-muted-foreground">/mo</span>
                  </div>
                  <ul className="mt-6 space-y-3 flex-1">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check size={16} className="mt-0.5 text-primary shrink-0" />
                        <span className="text-foreground/90">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#builder"
                    className={cn(
                      "mt-8 h-12 rounded-full font-semibold inline-flex items-center justify-center transition active:scale-[0.98]",
                      popular
                        ? "bg-primary text-primary-foreground hover:brightness-110"
                        : "border border-primary/40 text-primary hover:bg-primary/10",
                    )}
                  >
                    Get {p.name} →
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
