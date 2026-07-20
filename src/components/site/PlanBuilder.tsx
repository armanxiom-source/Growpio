import { useEffect, useMemo, useRef, useState } from "react";
import { Minus, Plus, Lock, Check, FileDown, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { site } from "@/lib/site-config";
import { Reveal } from "./Reveal";
import { LeadModal, type PlanData } from "./LeadModal";
import { exportQuotationPDF } from "@/lib/pdf";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { usePlanBuilderSettings, useFreeServices, usePremiumAddons } from "@/hooks/use-content";

function useAnimatedNumber(value: number) {
  const [display, setDisplay] = useState(value);
  const prev = useMemo(() => ({ v: value }), []);
  if (prev.v !== value) {
    const from = display;
    const to = value;
    const dur = 350;
    const start = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(from + (to - from) * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    prev.v = value;
  }
  return display;
}

export function PlanBuilder() {
  const { data: settings } = usePlanBuilderSettings();
  const { data: freeServices = [] } = useFreeServices();
  const { data: addons = [] } = usePremiumAddons();

  const reelPrice = settings?.price_per_reel ?? site.reelPrice;
  const longVideoPrice = settings?.price_per_long_video ?? site.longVideoPrice;

  const [reels, setReels] = useState(0);
  const [longVideos, setLongVideos] = useState(0);
  const [selectedAddons, setSelectedAddons] = useState<Set<string>>(new Set());
  const [modalOpen, setModalOpen] = useState(false);

  const reelTotal = reels * reelPrice;
  const longTotal = longVideos * longVideoPrice;
  const addonTotal = addons
    .filter((a) => selectedAddons.has(a.id))
    .reduce((s, a) => s + a.price, 0);
  const total = reelTotal + longTotal + addonTotal;
  const totalDisplay = useAnimatedNumber(total);

  const unlocked = freeServices.filter((s) => reels >= s.unlock_at_reels);
  const nextService = freeServices.find((s) => reels < s.unlock_at_reels);
  const nextIn = nextService ? nextService.unlock_at_reels - reels : 0;

  const selectedAddonList = addons.filter((a) => selectedAddons.has(a.id));
  const unlockedFreeValue = unlocked.reduce((sum, service) => sum + service.value_price, 0);
  const summary = `${reels} reels + ${longVideos} long videos${selectedAddons.size ? ` + ${selectedAddons.size} add-on(s)` : ""}${unlocked.length ? ` + ${unlocked.length} free service(s) worth ₹${unlockedFreeValue.toLocaleString("en-IN")}` : ""} = ₹${total.toLocaleString("en-IN")}/mo`;

  const planData: PlanData = useMemo(
    () => ({
      reels,
      long_videos: longVideos,
      reel_total: reelTotal,
      long_video_total: longTotal,
      addons: selectedAddonList.map((a) => ({ title: a.title, price: a.price })),
      free_unlocked: unlocked.map((u) => ({ title: u.title, value: u.value_price, icon: u.icon })),
      total_amount: total,
      plan_summary: summary,
    }),
    [reels, longVideos, reelTotal, longTotal, selectedAddonList, unlocked, total, summary],
  );

  const previousUnlocked = useRef(unlocked.length);
  const firstUnlockCheck = useRef(true);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("growpio:plan-update", { detail: planData }));
  }, [planData]);

  useEffect(() => {
    const openPlanModal = () => setModalOpen(true);
    window.addEventListener("growpio:open-plan-modal", openPlanModal);
    return () => window.removeEventListener("growpio:open-plan-modal", openPlanModal);
  }, []);

  useEffect(() => {
    if (firstUnlockCheck.current) {
      firstUnlockCheck.current = false;
      previousUnlocked.current = unlocked.length;
      return;
    }

    if (unlocked.length > previousUnlocked.current) {
      const newlyUnlocked = unlocked.slice(previousUnlocked.current);
      newlyUnlocked.forEach((service) => {
        toast.success(`${service.icon} Free service unlocked`, {
          description: `${service.title} worth ₹${service.value_price.toLocaleString("en-IN")} added free.`,
          duration: 4500,
        });
      });
    }
    previousUnlocked.current = unlocked.length;
  }, [unlocked]);

  const handleExport = () =>
    exportQuotationPDF({
      reels,
      longVideos,
      reelTotal,
      longTotal,
      addons: selectedAddonList.map((a) => ({ title: a.title, price: a.price })),
      freeUnlocked: unlocked.map((u) => ({ title: u.title, value: u.value_price })),
      total,
    });

  return (
    <section id="builder" className="relative py-20 md:py-28 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-xs text-primary">
            <Sparkles size={14} /> Custom Plan Builder
          </div>
          <h2 className="mt-5 font-display font-extrabold text-4xl md:text-6xl">
            Pay Per Reel. Keep What You Earn.
          </h2>
          <p className="mt-4 text-muted-foreground">
            ₹{reelPrice.toLocaleString("en-IN")} per reel — fully shot & edited. Add more, unlock
            powerful free services.
          </p>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-[minmax(0,1fr)_380px] gap-8">
          <div className="space-y-6">
            <Reveal className="card-surface rounded-2xl p-5 sm:p-6 md:p-8">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
                <span>📹</span> Monthly Videos
              </div>
              <Stepper
                label="Short Videos (Reels)"
                sublabel={`Investment: ₹${reelTotal.toLocaleString("en-IN")}`}
                value={reels}
                onChange={setReels}
                unit="reels / month"
              />
              <div className="my-6 h-px bg-border" />
              <Stepper
                label="Long Videos"
                sublabel={`Investment: ₹${longTotal.toLocaleString("en-IN")}`}
                value={longVideos}
                onChange={setLongVideos}
                unit="long videos / month"
              />
              <div className="mt-8 flex items-center justify-between gap-4 pt-6 border-t border-border">
                <div className="text-sm text-muted-foreground">Total Monthly Investment</div>
                <div className="tabular text-2xl md:text-3xl font-bold text-primary">
                  ₹{totalDisplay.toLocaleString("en-IN")}
                </div>
              </div>
              {nextService && reels > 0 && (
                <div className="mt-4 text-xs text-muted-foreground bg-primary/5 border border-primary/20 rounded-lg px-3 py-2">
                  Add <span className="text-primary font-semibold">{nextIn}</span> more{" "}
                  {nextIn === 1 ? "reel" : "reels"} → unlock{" "}
                  <em className="text-foreground not-italic">{nextService.title}</em>
                </div>
              )}
            </Reveal>

            <Reveal className="card-surface rounded-2xl p-6 md:p-8">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold">Free Services Unlocked</h3>
                <div className="font-mono text-sm text-primary">
                  {unlocked.length} / {freeServices.length}
                </div>
              </div>
              <div className="mt-4 h-2 bg-surface-2 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-[oklch(0.75_0.16_155)]"
                  initial={false}
                  animate={{
                    width: `${freeServices.length ? (unlocked.length / freeServices.length) * 100 : 0}%`,
                  }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {freeServices.map((s) => {
                  const on = reels >= s.unlock_at_reels;
                  return (
                    <motion.div
                      key={s.id}
                      layout
                      className={cn(
                        "rounded-xl border p-4 transition-all",
                        on
                          ? "border-primary/40 bg-primary/5"
                          : "border-border bg-surface-2/40 opacity-70",
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={cn(
                            "grid place-items-center h-9 w-9 rounded-lg shrink-0",
                            on ? "bg-primary text-primary-foreground" : "bg-surface-2",
                          )}
                        >
                          {on ? <Check size={16} /> : <Lock size={14} />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span>{s.icon}</span>
                            <div className="text-sm font-semibold truncate">{s.title}</div>
                          </div>
                          <div className="mt-1 text-xs text-muted-foreground">{s.description}</div>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                              Unlock at {s.unlock_at_reels} reels
                            </div>
                            <div
                              className={cn(
                                "font-mono text-xs",
                                on ? "text-primary" : "text-muted-foreground line-through",
                              )}
                            >
                              ₹{s.value_price.toLocaleString("en-IN")}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal className="card-surface rounded-2xl p-6 md:p-8">
              <h3 className="font-display text-2xl font-bold">Premium Add-ons</h3>
              <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {addons.map((a) => {
                  const on = selectedAddons.has(a.id);
                  return (
                    <button
                      key={a.id}
                      onClick={() =>
                        setSelectedAddons((prev) => {
                          const n = new Set(prev);
                          n.has(a.id) ? n.delete(a.id) : n.add(a.id);
                          return n;
                        })
                      }
                      className={cn(
                        "text-left rounded-xl border p-4 transition-all hover:-translate-y-0.5",
                        on
                          ? "border-primary bg-primary/10 glow-ring"
                          : "border-border bg-surface-2/40 hover:border-primary/40",
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-lg">{a.icon}</span>
                        <span
                          className={cn(
                            "font-mono text-xs",
                            on ? "text-primary" : "text-muted-foreground",
                          )}
                        >
                          +₹{a.price.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="mt-3 text-sm font-semibold">{a.title}</div>
                      <div className="mt-1 text-xs text-muted-foreground">{a.description}</div>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-24 h-fit">
            <Reveal className="card-surface rounded-2xl p-6 md:p-7 glow-ring">
              <h3 className="font-display text-xl font-bold">Your Plan Summary</h3>
              <div className="mt-5 space-y-3 text-sm">
                <Row
                  label={`📱 ${reels} Reel(s)`}
                  value={`₹${reelTotal.toLocaleString("en-IN")}`}
                />
                <Row
                  label={`🎥 ${longVideos} Long Video(s)`}
                  value={`₹${longTotal.toLocaleString("en-IN")}`}
                />
                <Row
                  label={`🎁 ${unlocked.length} services FREE`}
                  value={
                    unlocked.length
                      ? `₹${unlocked.reduce((s, u) => s + u.value_price, 0).toLocaleString("en-IN")}`
                      : "₹0"
                  }
                  accent
                />
                {selectedAddons.size > 0 && (
                  <Row
                    label={`✨ ${selectedAddons.size} add-on(s)`}
                    value={`₹${addonTotal.toLocaleString("en-IN")}`}
                  />
                )}
              </div>
              <div className="mt-5 pt-5 border-t border-border flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total / Month</span>
                <span className="tabular text-2xl font-bold text-primary">
                  ₹{totalDisplay.toLocaleString("en-IN")}
                </span>
              </div>
              <AnimatePresence>
                {nextService && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 text-xs text-muted-foreground bg-primary/5 border border-primary/20 rounded-lg px-3 py-2">
                      🎁 <strong className="text-primary">{nextIn}</strong> more{" "}
                      {nextIn === 1 ? "video" : "videos"} → unlock{" "}
                      <em className="text-foreground not-italic">{nextService.title}</em>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <button
                onClick={() => setModalOpen(true)}
                className="mt-5 w-full h-12 rounded-full bg-primary text-primary-foreground font-semibold shadow-[0_10px_40px_-10px_var(--primary)] hover:brightness-110 active:scale-[0.98] transition"
              >
                Get This Plan →
              </button>
              <button
                onClick={handleExport}
                className="mt-3 w-full h-11 rounded-full border border-primary/40 text-primary hover:bg-primary/10 font-medium inline-flex items-center justify-center gap-2 transition"
              >
                <FileDown size={16} /> Export Quotation PDF
              </button>
            </Reveal>
          </aside>
        </div>
      </div>

      <LeadModal open={modalOpen} onClose={() => setModalOpen(false)} planData={planData} />
    </section>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground truncate mr-3">{label}</span>
      <span
        className={cn(
          "font-mono text-sm shrink-0",
          accent ? "text-[oklch(0.75_0.16_155)]" : "text-foreground",
        )}
      >
        {value}
      </span>
    </div>
  );
}

function Stepper({
  label,
  sublabel,
  value,
  onChange,
  unit,
}: {
  label: string;
  sublabel: string;
  value: number;
  onChange: (n: number) => void;
  unit: string;
}) {
  return (
    <div className="mt-6 first:mt-0">
      <div className="flex items-center justify-between gap-3 text-left">
        <div className="min-w-0 flex-1">
          <div className="font-semibold text-base sm:text-lg leading-tight">{label}</div>
          <div className="text-xs sm:text-sm text-muted-foreground mt-1">{sublabel}</div>
        </div>
        <div className="flex items-center justify-end gap-2 sm:gap-3 shrink-0">
          <button
            onClick={() => onChange(Math.max(0, value - 1))}
            className="h-11 w-11 md:h-12 md:w-12 grid place-items-center rounded-full border border-border hover:border-primary hover:text-primary transition active:scale-95 shrink-0"
            aria-label={`Decrease ${label}`}
          >
            <Minus size={16} />
          </button>
          <div className="w-[70px] sm:w-[92px] text-center">
            <div className="tabular text-2xl font-bold">{value}</div>
            <div className="text-[9px] sm:text-[10px] uppercase tracking-wider text-muted-foreground leading-tight">
              {unit}
            </div>
          </div>
          <button
            onClick={() => onChange(Math.min(1000, value + 1))}
            className="h-11 w-11 md:h-12 md:w-12 grid place-items-center rounded-full bg-primary text-primary-foreground hover:brightness-110 transition active:scale-95 shrink-0"
            aria-label={`Increase ${label}`}
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
