import { useEffect, useState } from "react";

/**
 * Global Apple-style motion layer:
 * - Aurora / mesh gradient drift + floating orbs (ambient depth)
 * - Cursor spotlight (visionOS style)
 * - Specular highlight tracking for [data-specular] / .specular elements
 * - Ripple feedback on [data-ripple] / button presses
 * - Grain overlay
 */
export function MotionLayer() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setEnabled(true);

    let raf = 0;
    let x = -200;
    let y = -200;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const root = document.documentElement;
        root.style.setProperty("--cx", `${x}px`);
        root.style.setProperty("--cy", `${y}px`);

        const el = document.elementFromPoint(x, y);
        const card = el?.closest<HTMLElement>(".specular");
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${x - r.left}px`);
          card.style.setProperty("--my", `${y - r.top}px`);
          if (card.dataset["tilt"] !== undefined) {
            const px = (x - r.left) / r.width - 0.5;
            const py = (y - r.top) / r.height - 0.5;
            card.style.transform = `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-4px)`;
          }
        }
      });
    };

    const onOut = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(".specular");
      if (card && card.dataset["tilt"] !== undefined) card.style.transform = "";
    };

    const onDown = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-ripple], button, a[href^='#']",
      );
      if (!target) return;
      const r = target.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2;
      const ink = document.createElement("span");
      ink.className = "ripple-ink";
      ink.style.width = `${size}px`;
      ink.style.height = `${size}px`;
      ink.style.left = `${e.clientX - r.left}px`;
      ink.style.top = `${e.clientY - r.top}px`;
      const prevPos = getComputedStyle(target).position;
      if (prevPos === "static") target.style.position = "relative";
      if (getComputedStyle(target).overflow === "visible") target.style.overflow = "hidden";
      target.appendChild(ink);
      window.setTimeout(() => ink.remove(), 620);
    };

    if (!coarse) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerout", onOut, { passive: true });
    }
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onOut);
      window.removeEventListener("pointerdown", onDown);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="aurora" />
        <span className="orb h-56 w-56 left-[8%] top-[18%]" style={{ animationDelay: "0s" }} />
        <span className="orb h-40 w-40 right-[12%] top-[42%]" style={{ animationDelay: "2.5s" }} />
        <span className="orb h-64 w-64 left-[55%] bottom-[6%]" style={{ animationDelay: "4s" }} />
      </div>
      {enabled && <div aria-hidden className="cursor-spotlight" />}
      <div aria-hidden className="grain" />
    </>
  );
}
