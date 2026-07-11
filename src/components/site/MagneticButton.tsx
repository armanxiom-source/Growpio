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
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.25}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  const cls = cn(
    "inline-flex h-12 md:h-14 items-center justify-center rounded-full px-7 md:px-8 text-sm md:text-base font-semibold transition-[transform,background,box-shadow] duration-200 active:scale-[0.97] will-change-transform",
    variant === "primary"
      ? "bg-primary text-primary-foreground shadow-[0_10px_40px_-10px_var(--primary)] hover:brightness-110"
      : "border border-primary/40 text-primary hover:bg-primary/10",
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
