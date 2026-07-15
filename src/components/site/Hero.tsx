import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { site } from "@/lib/site-config";
import { MagneticButton } from "./MagneticButton";


const words = ["Reels", "That", "Sell", "Properties", "Faster."];

export function Hero() {
  return (
    <section id="top" className="relative pt-32 md:pt-40 pb-20 md:pb-28 bg-hero overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs md:text-sm text-primary"
        >
          <span>🏆</span>
          <span className="font-medium">
            {site.city}'s {site.tagline}
          </span>
        </motion.div>

        <h1 className="mt-8 font-display font-extrabold text-5xl md:text-7xl lg:text-8xl leading-[0.95]">
          <span className="block">Beat Your Competitor.</span>
          <span className="block mt-2 text-primary">
            {words.map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.15 + i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block mr-3"
              >
                {w}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-6 max-w-2xl mx-auto text-base md:text-lg text-muted-foreground"
        >
          Full-service reels from just{" "}
          <span className="text-foreground font-semibold">₹{site.reelPrice.toLocaleString("en-IN")}</span>{" "}
          — we shoot, edit, post & market so you close more deals in {site.city}.
        </motion.p>

        <StatsRow />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <MagneticButton href="#builder" variant="primary">
            Build Custom Plan
          </MagneticButton>
          <MagneticButton href="#plans" variant="ghost">
            View Fixed Plans
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}

function StatsRow() {
  return (
    <div className="mt-12 mx-auto max-w-3xl card-surface rounded-2xl px-6 md:px-10 py-6 md:py-8 grid grid-cols-3 gap-4 md:gap-8">
      {site.stats.map((s, i) => (
        <div key={i} className="text-center min-w-0">
          <div className="tabular text-3xl md:text-5xl font-bold text-primary">
            <AnimatedStat value={s.value} delay={400 + i * 150} />
          </div>
          <div className="mt-1 text-[11px] md:text-xs uppercase tracking-wider text-muted-foreground">
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}

function formatStat(n: number, target: number): string {
  if (target >= 1_000_000) {
    const v = n / 1_000_000;
    return (v >= 10 ? Math.round(v).toString() : v.toFixed(1).replace(/\.0$/, "")) + "M";
  }
  if (target >= 10_000) {
    return Math.round(n / 1_000) + "K";
  }
  if (target >= 1_000) {
    return Math.round(n).toLocaleString("en-IN");
  }
  return Number.isInteger(target) ? String(Math.round(n)) : n.toFixed(1);
}

function AnimatedStat({ value, delay = 0 }: { value: string; delay?: number }) {
  const match = value.match(/^([\d.]+)(.*)$/);
  const target = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const [display, setDisplay] = useState(match ? formatStat(0, target) + suffix : value);

  useEffect(() => {
    if (!match) return;
    const duration = 1800;
    let raf = 0;
    let startTs = 0;
    const startTimer = window.setTimeout(() => {
      const tick = (t: number) => {
        if (!startTs) startTs = t;
        const p = Math.min(1, (t - startTs) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setDisplay(formatStat(target * eased, target) + suffix);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      window.clearTimeout(startTimer);
      cancelAnimationFrame(raf);
    };
  }, [value, delay]);

  return <>{display}</>;
}

