import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
};

export function MagneticButton({ href, onClick, children, variant = "primary", className }: Props) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);

  const onMove = (e: React.MouseEvent) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    el.style.transition = "transform 0.12s linear";
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.25}px) scale(1.02)`;
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform 0.6s var(--ease-spring)";
    el.style.transform = "translate(0,0) scale(1)";
  };

  const cls = cn(
    "relative overflow-hidden specular press inline-flex h-12 md:h-14 items-center justify-center rounded-full px-7 md:px-8 text-sm md:text-base font-semibold transition-[background,box-shadow,filter] duration-300 will-change-transform",
    variant === "primary"
      ? "bg-primary text-primary-foreground ambient-glow hover:brightness-110"
      : "glass border border-primary/40 text-primary hover:bg-primary/10",
    className,
  );

  const inner = <span className="pointer-events-none">{children}</span>;

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={cls}
      >
        {inner}
      </a>
    );
  }
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cls}
    >
      {inner}
    </button>
  );
}
