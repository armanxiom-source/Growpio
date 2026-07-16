import { whyUs as fallbackWhyUs } from "@/lib/site-config";
import { Reveal } from "./Reveal";
import { useWhyUs } from "@/hooks/use-content";

export function WhyUs() {
  const { data } = useWhyUs();
  const rows = data && data.length ? data : fallbackWhyUs.map((w, i) => ({ id: String(i), icon: w.icon, title: w.title, description: w.desc, display_order: i }));
  return (
    <section id="why" className="relative py-20 md:py-28 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs text-primary">
            Why Choose Us
          </div>
          <h2 className="mt-5 font-display font-extrabold text-4xl md:text-6xl">
            Built for Local Real Estate
          </h2>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {rows.map((w, i) => (
            <Reveal key={w.id} delay={i * 60}>
              <div className="card-surface rounded-2xl p-6 md:p-7 h-full transition-all hover:-translate-y-1 hover:border-primary/40 group">
                <div className="text-3xl group-hover:scale-110 transition-transform inline-block">
                  {w.icon}
                </div>
                <h3 className="mt-4 font-display text-xl font-bold">{w.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{(w as any).description ?? (w as any).desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
