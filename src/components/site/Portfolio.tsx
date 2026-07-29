import { useState, useMemo } from "react";
import { Play, X } from "lucide-react";
import { Reveal } from "./Reveal";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { usePortfolioVideos, toEmbedUrl, type PortfolioVideo } from "@/hooks/use-content";

const categories = ["All", "Builder", "Broker", "Developer"] as const;

export function Portfolio() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const [playing, setPlaying] = useState<PortfolioVideo | null>(null);
  const { data = [], isLoading } = usePortfolioVideos();
  const items = useMemo(
    () => (cat === "All" ? data : data.filter((p) => p.category === cat)),
    [cat, data],
  );

  return (
    <section id="work" className="relative py-20 md:py-28 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> Real Work. Real
            Results.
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

        {isLoading ? (
          <div className="mt-10 text-center text-sm text-muted-foreground">Loading videos…</div>
        ) : items.length === 0 ? (
          <div className="mt-10 text-center text-sm text-muted-foreground">
            No videos yet. Add some in the admin panel.
          </div>
        ) : (
          <motion.div layout className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            <AnimatePresence mode="popLayout">
              {items.map((p, i) => (
                <motion.button
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  onClick={() => setPlaying(p)}
                  className="group relative aspect-[9/16] card-surface rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-1 transition-transform text-left"
                >
                  {p.thumbnail_url ? (
                    <img
                      src={p.thumbnail_url}
                      alt={p.title}
                      loading="lazy"
                      decoding="async"
                      width="540"
                      height="960"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-surface-2 via-surface to-surface-2" />
                  )}
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition" />
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="h-14 w-14 rounded-full bg-primary/90 grid place-items-center group-hover:scale-110 transition-transform shadow-2xl">
                      <Play
                        className="text-primary-foreground ml-0.5"
                        size={22}
                        fill="currentColor"
                      />
                    </div>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                    <div className="text-[9px] sm:text-[10px] uppercase tracking-widest text-primary">
                      {p.category}
                    </div>
                    <div className="mt-0.5 text-[11px] sm:text-sm font-semibold text-white line-clamp-1">
                      {p.title}
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-white/70 line-clamp-1">
                      {p.video_type_label}
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {playing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur grid place-items-center p-4"
            onClick={() => setPlaying(null)}
          >
            <button
              onClick={() => setPlaying(null)}
              className="absolute top-4 right-4 h-11 w-11 rounded-full bg-white/10 hover:bg-white/20 text-white grid place-items-center"
            >
              <X size={20} />
            </button>
            <div
              className="w-full max-w-md aspect-[9/16] rounded-2xl overflow-hidden bg-black shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={toEmbedUrl(playing.video_url)}
                loading="lazy"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="w-full h-full"
                title={playing.title}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
