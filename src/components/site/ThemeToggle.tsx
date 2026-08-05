import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "growpio-theme";

export function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const stored = (typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY)) as
      | "light"
      | "dark"
      | null;
    const initial = stored ?? "dark";
    applyTheme(initial);
    setTheme(initial);
  }, []);

  const toggle = (e?: React.MouseEvent) => {
    const next = theme === "dark" ? "light" : "dark";
    const commit = () => {
      applyTheme(next);
      localStorage.setItem(STORAGE_KEY, next);
      setTheme(next);
    };

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!doc.startViewTransition || reduced) {
      commit();
      return;
    }

    // Radial theme reveal from the toggle button
    const x = e?.clientX ?? window.innerWidth - 60;
    const y = e?.clientY ?? 60;
    document.documentElement.style.setProperty("--vt-x", `${x}px`);
    document.documentElement.style.setProperty("--vt-y", `${y}px`);
    document.documentElement.classList.add("vt-theme");
    const t = doc.startViewTransition(commit);
    t.finished.finally(() => document.documentElement.classList.remove("vt-theme"));
  };

  return { theme, toggle };

}

function applyTheme(t: "light" | "dark") {
  const root = document.documentElement;
  root.classList.toggle("dark", t === "dark");
  root.classList.toggle("light", t === "light");
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={(e) => toggle(e)}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className={`relative h-10 w-10 grid place-items-center rounded-full border border-border glass press specular overflow-hidden hover:border-primary hover:text-primary transition-[color,border-color,transform] duration-300 ${className}`}
    >
      <span
        key={theme}
        className="grid place-items-center"
        style={{ animation: "blur-reveal 0.5s var(--ease-spring) both" }}
      >
        {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
      </span>
    </button>
  );
}
