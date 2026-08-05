import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { ThemeToggle, useTheme } from "./ThemeToggle";

const links = [
  { n: "01", label: "Pricing", href: "#builder" },
  { n: "02", label: "Plans", href: "#plans" },
  { n: "03", label: "Work", href: "#work" },
  { n: "04", label: "Why Us", href: "#why" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 200 && y > lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          "[transition-timing-function:var(--ease-spring)]",
          scrolled
            ? "glass border-b border-border shadow-[0_10px_40px_-30px_var(--primary)]"
            : "bg-transparent border-b border-transparent",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
        )}
      >
        <div className={cn("mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between gap-4 transition-all duration-500 [transition-timing-function:var(--ease-spring)]", scrolled ? "h-14 md:h-16" : "h-16 md:h-20")}>
          <BrandLink />
          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-[color,transform] duration-300 hover:-translate-y-0.5"
              >
                <span className="font-mono text-[10px] text-primary/70">{l.n}</span>
                <span className="relative">
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
                </span>
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="#builder"
              className="relative overflow-hidden specular press hidden md:inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground ambient-glow hover:brightness-110 transition-[filter,box-shadow] duration-300"
            >
              Build Your Plan →
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="relative overflow-hidden md:hidden h-10 w-10 grid place-items-center rounded-full border border-border glass press"
              aria-label="Toggle menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>


      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 md:hidden transition-opacity duration-300",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
      >
        <div className="absolute inset-0 bg-background/90 backdrop-blur-2xl" />
        <nav className="relative pt-24 px-8 flex flex-col gap-4">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-baseline gap-3 py-3 border-b border-border transition-all",
                open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
              )}
              style={{ transitionDelay: `${i * 60 + 100}ms`, transitionDuration: "500ms" }}
            >
              <span className="font-mono text-xs text-primary">{l.n}</span>
              <span className="font-display text-3xl font-bold">{l.label}</span>
            </a>
          ))}
          <a
            href="#builder"
            onClick={() => setOpen(false)}
            className="relative overflow-hidden press mt-4 inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground ambient-glow"
          >
            Build Your Plan →
          </a>
        </nav>
      </div>
    </>
  );
}

function BrandLink() {
  const { theme } = useTheme();
  const src = theme === "light" ? site.logoDark ?? site.logo : site.logoStandard ?? site.logo;
  return (
    <a href="#top" className="flex items-center gap-2 font-display font-extrabold text-lg md:text-xl tracking-tight">
      <img
        key={src}
        src={src}
        alt={`${site.brandName} logo`}
        className="h-8 md:h-10 w-auto blur-reveal transition-transform duration-500 [transition-timing-function:var(--ease-spring)] hover:scale-105"
      />
      <span className="sr-only">{site.brandName}</span>
    </a>
  );
}

