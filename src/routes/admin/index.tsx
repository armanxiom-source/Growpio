import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  useHero, useStats, usePlanBuilderSettings, useFreeServices, usePremiumAddons,
  useFixedPlans, useFixedPlanFeatures, usePortfolioVideos, useWhyUs, useSiteSettings,
  useUpsertRow, useDeleteRow,
} from "@/hooks/use-content";
import { CrudSection, type FieldDef } from "@/components/admin/CrudSection";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: Dashboard,
  ssr: false,
});

const TABS = [
  "Hero", "Stats", "Pricing", "Free Services", "Add-ons",
  "Fixed Plans", "Portfolio", "Why Us", "Site Settings",
] as const;

function Dashboard() {
  const [tab, setTab] = useState<typeof TABS[number]>("Hero");

  return (
    <div className="p-5 md:p-8 max-w-4xl mx-auto">
      <div className="flex flex-wrap gap-2 mb-6 border-b border-border pb-3">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`h-9 px-4 rounded-full text-sm transition ${
              tab === t ? "bg-primary text-primary-foreground" : "border border-border text-muted-foreground hover:border-primary/40"
            }`}>
            {t}
          </button>
        ))}
      </div>

      {tab === "Hero" && <HeroAdmin />}
      {tab === "Stats" && <StatsAdmin />}
      {tab === "Pricing" && <PricingAdmin />}
      {tab === "Free Services" && <FreeServicesAdmin />}
      {tab === "Add-ons" && <AddonsAdmin />}
      {tab === "Fixed Plans" && <FixedPlansAdmin />}
      {tab === "Portfolio" && <PortfolioAdmin />}
      {tab === "Why Us" && <WhyUsAdmin />}
      {tab === "Site Settings" && <SiteSettingsAdmin />}
    </div>
  );
}

function HeroAdmin() {
  const { data } = useHero();
  const fields: FieldDef[] = [
    { key: "badge_text", label: "Badge Text", type: "text" },
    { key: "headline", label: "Headline", type: "textarea" },
    { key: "subheadline", label: "Subheadline", type: "textarea" },
    { key: "cta_primary_text", label: "Primary Button Label", type: "text" },
    { key: "cta_primary_link", label: "Primary Button Link", type: "text" },
    { key: "cta_secondary_text", label: "Secondary Button Label", type: "text" },
    { key: "cta_secondary_link", label: "Secondary Button Link", type: "text" },
  ];
  return <CrudSection title="Hero Section" rows={data ? [data] : []} fields={fields} table="hero_content" singleton />;
}

function StatsAdmin() {
  const { data = [] } = useStats();
  const fields: FieldDef[] = [
    { key: "label", label: "Label", type: "text" },
    { key: "value", label: "Value (e.g. 50+, 10M+)", type: "text" },
    { key: "display_order", label: "Order", type: "number" },
  ];
  return <CrudSection title="Trust Stats" rows={data} fields={fields} table="stats" primaryKey="label" />;
}

function PricingAdmin() {
  const { data } = usePlanBuilderSettings();
  const fields: FieldDef[] = [
    { key: "price_per_reel", label: "Price per Reel (₹)", type: "number" },
    { key: "price_per_long_video", label: "Price per Long Video (₹)", type: "number" },
  ];
  return <CrudSection title="Plan Builder Pricing" rows={data ? [data] : []} fields={fields} table="plan_builder_settings" singleton />;
}

function FreeServicesAdmin() {
  const { data = [] } = useFreeServices();
  const fields: FieldDef[] = [
    { key: "icon", label: "Icon (emoji)", type: "text" },
    { key: "title", label: "Title", type: "text" },
    { key: "description", label: "Description", type: "textarea" },
    { key: "unlock_at_reels", label: "Unlock at Reels", type: "number" },
    { key: "value_price", label: "Value Price (₹)", type: "number" },
    { key: "display_order", label: "Order", type: "number" },
  ];
  return <CrudSection title="Free Services Ladder" rows={data} fields={fields} table="free_services" primaryKey="title" />;
}

function AddonsAdmin() {
  const { data = [] } = usePremiumAddons();
  const fields: FieldDef[] = [
    { key: "icon", label: "Icon (emoji)", type: "text" },
    { key: "title", label: "Title", type: "text" },
    { key: "description", label: "Description", type: "textarea" },
    { key: "price", label: "Price (₹)", type: "number" },
    { key: "display_order", label: "Order", type: "number" },
  ];
  return <CrudSection title="Premium Add-ons" rows={data} fields={fields} table="premium_addons" primaryKey="title" />;
}

function FixedPlansAdmin() {
  const { data: plans = [] } = useFixedPlans();
  const { data: features = [] } = useFixedPlanFeatures();
  const upsertFeature = useUpsertRow("fixed_plan_features");
  const delFeature = useDeleteRow("fixed_plan_features");

  const fields: FieldDef[] = [
    { key: "plan_name", label: "Name", type: "text" },
    { key: "tagline", label: "Tagline", type: "text" },
    { key: "price", label: "Price (₹)", type: "number" },
    { key: "badge_text", label: "Badge (e.g. Most Popular)", type: "text" },
    { key: "cta_text", label: "CTA Button Text", type: "text" },
    { key: "display_order", label: "Order", type: "number" },
  ];

  return (
    <div className="space-y-6">
      <CrudSection title="Fixed Monthly Plans" rows={plans} fields={fields} table="fixed_plans" primaryKey="plan_name" />

      <section className="card-surface rounded-2xl p-6 md:p-7">
        <h2 className="font-display text-xl font-bold mb-5">Plan Features</h2>
        {plans.map((p) => {
          const own = features.filter((f) => f.plan_id === p.id);
          return (
            <div key={p.id} className="mb-6 last:mb-0">
              <div className="font-semibold mb-2">{p.plan_name}</div>
              <ul className="space-y-2">
                {own.map((f) => (
                  <li key={f.id} className="flex items-center gap-2 text-sm">
                    <span className="flex-1">{f.feature_text}</span>
                    <button onClick={async () => { if (confirm("Delete feature?")) { await delFeature.mutateAsync(f.id); toast.success("Deleted"); } }}
                      className="text-red-500 hover:text-red-400"><Trash2 size={14} /></button>
                  </li>
                ))}
              </ul>
              <AddFeature planId={p.id} nextOrder={(own[own.length-1]?.display_order ?? 0) + 1}
                onAdd={async (text) => { await upsertFeature.mutateAsync({ plan_id: p.id, feature_text: text, display_order: (own[own.length-1]?.display_order ?? 0) + 1 }); toast.success("Feature added"); }} />
            </div>
          );
        })}
      </section>
    </div>
  );
}

function AddFeature({ onAdd }: { planId: string; nextOrder: number; onAdd: (t: string) => Promise<void> }) {
  const [t, setT] = useState("");
  return (
    <div className="mt-2 flex gap-2">
      <input value={t} onChange={(e)=>setT(e.target.value)} placeholder="Add a feature bullet…"
        className="flex-1 h-9 rounded-lg bg-surface-2 border border-border px-3 text-sm focus:outline-none focus:border-primary" />
      <button onClick={async () => { if (!t.trim()) return; await onAdd(t.trim()); setT(""); }}
        className="h-9 px-3 rounded-full bg-primary text-primary-foreground text-sm inline-flex items-center gap-1"><Plus size={14} /> Add</button>
    </div>
  );
}

function PortfolioAdmin() {
  const { data = [] } = usePortfolioVideos();
  const fields: FieldDef[] = [
    { key: "title", label: "Title", type: "text" },
    { key: "category", label: "Category", type: "select", options: [
      { value: "Builder", label: "Builder" },
      { value: "Broker", label: "Broker" },
      { value: "Developer", label: "Developer" },
    ]},
    { key: "video_type_label", label: "Video Type Label (e.g. Cinematic Reel)", type: "text" },
    { key: "video_url", label: "Video URL (Google Drive or YouTube)", type: "text", placeholder: "https://drive.google.com/file/d/..." },
    { key: "thumbnail_url", label: "Thumbnail Image URL", type: "text", placeholder: "https://..." },
    { key: "is_featured", label: "Featured", type: "boolean" },
    { key: "display_order", label: "Order", type: "number" },
  ];
  return <CrudSection title="Portfolio Videos" rows={data} fields={fields} table="portfolio_videos" primaryKey="title" />;
}

function WhyUsAdmin() {
  const { data = [] } = useWhyUs();
  const fields: FieldDef[] = [
    { key: "icon", label: "Icon (emoji)", type: "text" },
    { key: "title", label: "Title", type: "text" },
    { key: "description", label: "Description", type: "textarea" },
    { key: "display_order", label: "Order", type: "number" },
  ];
  return <CrudSection title="Why Choose Us" rows={data} fields={fields} table="why_us_features" primaryKey="title" />;
}

function SiteSettingsAdmin() {
  const { data } = useSiteSettings();
  const fields: FieldDef[] = [
    { key: "phone", label: "Phone", type: "text" },
    { key: "email", label: "Email", type: "text" },
    { key: "footer_tagline", label: "Footer Tagline", type: "text" },
    { key: "copyright_text", label: "Copyright Line", type: "text" },
  ];
  return <CrudSection title="Site Settings" rows={data ? [data] : []} fields={fields} table="site_settings" singleton />;
}
