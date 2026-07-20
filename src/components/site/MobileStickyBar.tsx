import { useEffect, useState } from "react";
import { site } from "@/lib/site-config";
import type { PlanData } from "./LeadModal";

const defaultPlan: PlanData = {
  reels: 0,
  long_videos: 0,
  reel_total: 0,
  long_video_total: 0,
  addons: [],
  free_unlocked: [],
  total_amount: 0,
  plan_summary: `0 reels + 0 long videos = ₹0/mo`,
};

export function MobileStickyBar() {
  const [show, setShow] = useState(false);
  const [plan, setPlan] = useState<PlanData>(defaultPlan);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    const onPlanUpdate = (event: Event) => {
      const detail = (event as CustomEvent<PlanData>).detail;
      if (detail) setPlan(detail);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("growpio:plan-update", onPlanUpdate);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("growpio:plan-update", onPlanUpdate);
    };
  }, []);

  const hasSelection = plan.reels > 0 || plan.long_videos > 0 || plan.addons.length > 0;
  const priceLabel = hasSelection
    ? `₹${plan.total_amount.toLocaleString("en-IN")}/mo`
    : `₹${site.reelPrice.toLocaleString("en-IN")}/reel`;
  const detailLabel = hasSelection
    ? `${plan.reels} reels · ${plan.long_videos} long · ${plan.free_unlocked.length} free`
    : "From";

  return (
    <div
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 p-3 transition-transform duration-300 ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-auto max-w-md card-surface rounded-full flex items-center justify-between gap-3 pl-5 pr-2 py-2 shadow-2xl glow-ring">
        <div className="min-w-0 flex-1">
          <div className="truncate text-[10px] uppercase tracking-widest text-muted-foreground">
            {detailLabel}
          </div>
          <div className="tabular truncate text-sm font-bold text-primary">{priceLabel}</div>
        </div>
        <button
          type="button"
          onClick={() => {
            document
              .getElementById("builder")
              ?.scrollIntoView({ behavior: "smooth", block: "start" });
            window.dispatchEvent(new Event("growpio:open-plan-modal"));
          }}
          className="h-11 px-5 rounded-full bg-primary text-primary-foreground font-semibold text-sm inline-flex items-center shrink-0"
        >
          Get Plan →
        </button>
      </div>
    </div>
  );
}
