import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { site } from "@/lib/site-config";
import { MagneticButton } from "./MagneticButton";
import { useHero, useStats } from "@/hooks/use-content";

export function Hero() {
  const { data: hero } = useHero();
  const badge = hero?.badge_text ?? `${site.city}'s ${site.tagline}`;
  const headline = hero?.headline ?? "Beat Your Competitor. Reels That Sell Properties Faster.";
  const subheadline =
    hero?.subheadline ??
    `Full-service reels from just ₹${site.reelPrice.toLocaleString("en-IN")} — we shoot, edit, post & market so you close more deals in ${site.city}.`;
  const ctaPrimary = {
    text: hero?.cta_primary_text ?? "Build Custom Plan",
    link: hero?.cta_primary_link ?? "#builder",
  };
  const ctaSecondary = {
    text: hero?.cta_secondary_text ?? "View Fixed Plans",
    link: hero?.cta_secondary_link ?? "#plans",
  };

  const words = headline.split(/\s+/);

  return (
    <section
      id="top"
      className="relative pt-24 sm:pt-28 md:pt-36 pb-16 md:pb-24 bg-hero overflow-hidden"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3.5 py-1.5 text-[11px] sm:text-xs md:text-sm text-primary"
        >
          <span>🏆</span>
          <span className="font-medium">{badge}</span>
        </motion.div>

        <h1 className="mt-6 font-display font-extrabold text-[2.15rem] leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl tracking-tight">
          <span className="block text-primary">
            {words.map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.15 + i * 0.05, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block mr-2"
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
          className="mt-5 max-w-xl mx-auto text-sm sm:text-base md:text-lg text-muted-foreground px-1"
        >
          {subheadline}
        </motion.p>

        <StatsRow />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <MagneticButton href={ctaPrimary.link} variant="primary">
            {ctaPrimary.text}
          </MagneticButton>
          <MagneticButton href={ctaSecondary.link} variant="ghost">
            {ctaSecondary.text}
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}

function StatsRow() {
  const { data = [] } = useStats();
  const stats = data.length
    ? data
    : [
        { id: "a", label: "Projects Delivered", value: "50+", display_order: 1 },
        { id: "b", label: "Content Views", value: "10M+", display_order: 2 },
        { id: "c", label: "Real Estate Brands", value: "20+", display_order: 3 },
      ];
  return (
    <div className="mt-10 mx-auto max-w-2xl card-surface rounded-2xl px-4 sm:px-6 md:px-10 py-5 md:py-6 grid grid-cols-3 gap-3 sm:gap-6 md:gap-8">
      {stats.map((s, i) => (
        <div key={s.id} className="text-center min-w-0">
          <div className="font-display text-[1.7rem] leading-none sm:text-4xl md:text-5xl font-extrabold text-primary tracking-tight">
            <AnimatedStat value={s.value} delay={400 + i * 150} />
          </div>
          <div className="mt-2 font-display text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-[0.08em] text-muted-foreground leading-tight">
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Parses a stat like "50+", "10M+", "1.5K+", "95%" — animates the numeric part from 0 → target. */
function AnimatedStat({ value, delay = 0 }: { value: string; delay?: number }) {
  const match = value.match(/^([\d.]+)\s*([KMB]?)(.*)$/i);
  const num = match ? parseFloat(match[1]) : 0;
  const magChar = match ? match[2].toUpperCase() : "";
  const rest = match ? match[3] : "";
  const mag =
    magChar === "M" ? 1_000_000 : magChar === "K" ? 1_000 : magChar === "B" ? 1_000_000_000 : 1;
  const target = num * mag;
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    setDisplay(0);
    if (!match) return;
    const duration = 1800;
    let raf = 0;
    let startTs = 0;
    const timer = window.setTimeout(() => {
      const tick = (t: number) => {
        if (!startTs) startTs = t;
        const p = Math.min(1, (t - startTs) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setDisplay(target * eased);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [value, delay, target]);

  if (!match) return <>{value}</>;

  // Format based on magnitude used in the original label
  let formatted: string;
  if (magChar === "M") {
    const v = Math.floor(display / 1_000_000);
    formatted = `${Math.min(Math.round(num), v)}M`;
  } else if (magChar === "K") {
    const v = display / 1_000;
    formatted = (v >= 10 ? Math.round(v) : v.toFixed(1).replace(/\.0$/, "")) + "K";
  } else if (magChar === "B") {
    const v = display / 1_000_000_000;
    formatted = (v >= 10 ? Math.round(v) : v.toFixed(1).replace(/\.0$/, "")) + "B";
  } else {
    formatted = String(Math.round(display));
  }
  return (
    <>
      {formatted}
      {rest}
    </>
  );
}
