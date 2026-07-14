import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { site } from "@/lib/site-config";
import { MagneticButton } from "./MagneticButton";

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current || seen) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [seen]);
  return { ref, seen };
}

const words = ["We", "Grow", "Real", "Estate", "Brands."];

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
            India's Premium Real Estate Media Agency
          </span>
        </motion.div>

        <h1 className="mt-8 font-display font-extrabold text-5xl md:text-7xl lg:text-8xl leading-[0.95]">
          <span className="block">India's Premium Media Agency.</span>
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
          Premium property shoots, cinematic videos, branding, websites & digital marketing that help builders and developers grow across India — starting at{" "}
          <span className="text-foreground font-semibold">₹{site.reelPrice.toLocaleString("en-IN")}</span> per reel.
        </motion.p>

        <StatsRow />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <MagneticButton href="#builder" variant="primary">
            Book a Free Consultation
          </MagneticButton>
          <MagneticButton href="#work" variant="ghost">
            View Our Work
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}

function StatsRow() {
  const { ref, seen } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="mt-12 mx-auto max-w-4xl card-surface rounded-2xl px-6 md:px-10 py-6 md:py-8 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8"
    >
      {site.stats.map((s, i) => (
        <div key={i} className="text-center min-w-0">
          <div className="tabular text-3xl md:text-5xl font-bold text-primary">
            {seen ? <AnimatedStat value={s.value} /> : "—"}
          </div>
          <div className="mt-1 text-[11px] md:text-xs uppercase tracking-wider text-muted-foreground">
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}

function AnimatedStat({ value }: { value: string }) {
  // Parse numeric prefix for count-up, keep suffix (like +, M, Cr) as-is
  const match = value.match(/^([\d.]+)(.*)$/);
  const [display, setDisplay] = useState(match ? "0" : value);

  useEffect(() => {
    if (!match) return;
    const target = parseFloat(match[1]);
    const suffix = match[2];
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const n = target * eased;
      setDisplay(
        (Number.isInteger(target) ? Math.round(n) : n.toFixed(1)) + suffix,
      );
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [match]);

  return <>{display}</>;
}
