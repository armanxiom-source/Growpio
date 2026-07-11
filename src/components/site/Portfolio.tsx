import { useState } from "react";
import { Play } from "lucide-react";
import { portfolio } from "@/lib/site-config";
import { Reveal } from "./Reveal";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const categories = ["All", "Builder", "Broker", "Developer"] as const;

export function Portfolio() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const items = cat === "All" ? portfolio : portfolio.filter((p) => p.category === cat);

  return (
    <section id="work" className="relative py-20 md:py-28 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> Real Work. Real Results.
          </div>
          <h2 className="mt-5 font-display font-extrabold text-4xl md:text-6xl">
            Videos That Make Properties Sell Faster
          </h2>
          <p className="mt-4 text-muted-foreground">
            Premium short-form real estate content — shot, edited & optimised for maximum reach.
          </p>
        </Reveal>

        <Reveal className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "h-9 rounded-full px-4 text-sm font-medium transition-all",
                cat === c
                  ? "bg-primary text-primary-foreground"
                  : "border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              {c}
            </button>
          ))}
        </Reveal>

        <motion.div layout className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {items.map((p, i) => (
              <motion.div
                key={`${cat}-${i}`}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="group relative aspect-[9/16] card-surface rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-1 transition-transform"
              >
                {/* Placeholder — replace with real video / thumbnail */}
                <div className="absolute inset-0 bg-gradient-to-br from-surface-2 via-surface to-surface-2 grid place-items-center">
                  <div className="text-center px-6">
                    <div className="mx-auto h-14 w-14 rounded-full bg-primary/20 border border-primary/40 grid place-items-center group-hover:scale-110 transition-transform">
                      <Play className="text-primary ml-0.5" size={20} />
                    </div>
                    <div className="mt-4 text-xs uppercase tracking-widest text-muted-foreground">
                      {p.title}
                    </div>
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-background via-background/70 to-transparent">
                  <div className="text-[10px] uppercase tracking-widest text-primary">
                    {p.category}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold">{p.label}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
