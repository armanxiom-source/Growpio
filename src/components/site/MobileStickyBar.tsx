import { useEffect, useState } from "react";
import { site } from "@/lib/site-config";

export function MobileStickyBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 p-3 transition-transform duration-300 ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-auto max-w-md card-surface rounded-full flex items-center justify-between pl-5 pr-2 py-2 shadow-2xl glow-ring">
        <div className="min-w-0">
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground">From</div>
          <div className="tabular text-sm font-bold text-primary">
            ₹{site.reelPrice.toLocaleString("en-IN")}/reel
          </div>
        </div>
        <a
          href="#builder"
          className="h-11 px-5 rounded-full bg-primary text-primary-foreground font-semibold text-sm inline-flex items-center"
        >
          Get Plan →
        </a>
      </div>
    </div>
  );
}
