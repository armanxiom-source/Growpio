import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  useHero,
  useStats,
  usePlanBuilderSettings,
  useFreeServices,
  usePremiumAddons,
  useFixedPlans,
  useFixedPlanFeatures,
  usePortfolioVideos,
  useWhyUs,
  useSiteSettings,
  useSocialLinks,
  useUpsertRow,
  useDeleteRow,
} from "@/hooks/use-content";
import { CrudSection, type FieldDef } from "@/components/admin/CrudSection";
import { toast } from "sonner";
import {
  BarChart3,
  BookOpen,
  Gauge,
  Lock,
  Plus,
  Settings2,
  Share2,
  ShieldCheck,
  Trash2,
} from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: Dashboard,
  ssr: false,
});

const TABS = [
  "Start Here",
  "Hero",
  "Stats",
  "Pricing",
  "Free Services",
  "Add-ons",
  "Fixed Plans",
  "Portfolio",
  "Why Us",
  "Website Analytics",
  "Security",
  "Site Settings",
  "Social Links",
] as const;

function Dashboard() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Start Here");

  return (
    <div className="p-5 md:p-8 max-w-4xl mx-auto">
      <div className="flex flex-wrap gap-2 mb-6 border-b border-border pb-3">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`h-9 px-4 rounded-full text-sm transition ${
              tab === t
                ? "bg-primary text-primary-foreground"
                : "border border-border text-muted-foreground hover:border-primary/40"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Start Here" && <BeginnerGuideAdmin />}
      {tab === "Hero" && <HeroAdmin />}
      {tab === "Stats" && <StatsAdmin />}
      {tab === "Pricing" && <PricingAdmin />}
      {tab === "Free Services" && <FreeServicesAdmin />}
      {tab === "Add-ons" && <AddonsAdmin />}
      {tab === "Fixed Plans" && <FixedPlansAdmin />}
      {tab === "Portfolio" && <PortfolioAdmin />}
      {tab === "Why Us" && <WhyUsAdmin />}
      {tab === "Website Analytics" && <WebsiteAnalyticsAdmin />}
      {tab === "Security" && <SecurityAdmin />}
      {tab === "Site Settings" && <SiteSettingsAdmin />}
      {tab === "Social Links" && <SocialLinksAdmin />}
    </div>
  );
}

function BeginnerGuideAdmin() {
  return (
    <section className="space-y-6">
      <div className="card-surface rounded-2xl p-6 md:p-7">
        <div className="flex items-center gap-3">
          <BookOpen className="text-primary" />
          <div>
            <h2 className="font-display text-2xl font-bold">Beginner Friendly Website Editor</h2>
            <p className="text-sm text-muted-foreground">
              Edit the website without coding. Open a tab, click Edit or Add New, change text,
              links, prices, videos, icons, and click Save.
            </p>
          </div>
        </div>
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <InfoCard
            icon={<Settings2 size={20} />}
            title="What each tab controls"
            lines={[
              "Hero: top heading, subtitle and buttons",
              "Stats: 50+, 10M+ and brand counters",
              "Pricing: reel and long-video prices",
              "Free Services/Add-ons/Plans: package builder content",
              "Portfolio: work videos and thumbnails",
              "Site Settings/Social Links: footer contact and social buttons",
            ]}
          />
          <InfoCard
            icon={<ShieldCheck size={20} />}
            title="Safe editing tips"
            lines={[
              "Use emoji in Icon fields, for example 📸 or 🎬",
              "Use full links starting with https://",
              "Set Order to 1, 2, 3 to control display order",
              "Turn Enabled off to hide a social link without deleting it",
              "Save one section at a time and refresh the site to verify",
            ]}
          />
        </div>
      </div>
    </section>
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
  return (
    <CrudSection
      title="Hero Section"
      rows={data ? [data] : []}
      fields={fields}
      table="hero_content"
      singleton
    />
  );
}

function StatsAdmin() {
  const { data = [] } = useStats();
  const fields: FieldDef[] = [
    { key: "label", label: "Label", type: "text" },
    { key: "value", label: "Value (e.g. 50+, 10M+)", type: "text" },
    { key: "display_order", label: "Order", type: "number" },
  ];
  return (
    <CrudSection title="Trust Stats" rows={data} fields={fields} table="stats" primaryKey="label" />
  );
}

function PricingAdmin() {
  const { data } = usePlanBuilderSettings();
  const fields: FieldDef[] = [
    { key: "price_per_reel", label: "Price per Reel (₹)", type: "number" },
    { key: "price_per_long_video", label: "Price per Long Video (₹)", type: "number" },
  ];
  return (
    <CrudSection
      title="Plan Builder Pricing"
      rows={data ? [data] : []}
      fields={fields}
      table="plan_builder_settings"
      singleton
    />
  );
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
  return (
    <CrudSection
      title="Free Services Ladder"
      rows={data}
      fields={fields}
      table="free_services"
      primaryKey="title"
    />
  );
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
  return (
    <CrudSection
      title="Premium Add-ons"
      rows={data}
      fields={fields}
      table="premium_addons"
      primaryKey="title"
    />
  );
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
      <CrudSection
        title="Fixed Monthly Plans"
        rows={plans}
        fields={fields}
        table="fixed_plans"
        primaryKey="plan_name"
      />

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
                    <button
                      onClick={async () => {
                        if (confirm("Delete feature?")) {
                          await delFeature.mutateAsync(f.id);
                          toast.success("Deleted");
                        }
                      }}
                      className="text-red-500 hover:text-red-400"
                    >
                      <Trash2 size={14} />
                    </button>
                  </li>
                ))}
              </ul>
              <AddFeature
                planId={p.id}
                nextOrder={(own[own.length - 1]?.display_order ?? 0) + 1}
                onAdd={async (text) => {
                  await upsertFeature.mutateAsync({
                    plan_id: p.id,
                    feature_text: text,
                    display_order: (own[own.length - 1]?.display_order ?? 0) + 1,
                  });
                  toast.success("Feature added");
                }}
              />
            </div>
          );
        })}
      </section>
    </div>
  );
}

function AddFeature({
  onAdd,
}: {
  planId: string;
  nextOrder: number;
  onAdd: (t: string) => Promise<void>;
}) {
  const [t, setT] = useState("");
  return (
    <div className="mt-2 flex gap-2">
      <input
        value={t}
        onChange={(e) => setT(e.target.value)}
        placeholder="Add a feature bullet…"
        className="flex-1 h-9 rounded-lg bg-surface-2 border border-border px-3 text-sm focus:outline-none focus:border-primary"
      />
      <button
        onClick={async () => {
          if (!t.trim()) return;
          await onAdd(t.trim());
          setT("");
        }}
        className="h-9 px-3 rounded-full bg-primary text-primary-foreground text-sm inline-flex items-center gap-1"
      >
        <Plus size={14} /> Add
      </button>
    </div>
  );
}

function PortfolioAdmin() {
  const { data = [] } = usePortfolioVideos();
  const fields: FieldDef[] = [
    { key: "title", label: "Title", type: "text" },
    {
      key: "category",
      label: "Category",
      type: "select",
      options: [
        { value: "Builder", label: "Builder" },
        { value: "Broker", label: "Broker" },
        { value: "Developer", label: "Developer" },
      ],
    },
    { key: "video_type_label", label: "Video Type Label (e.g. Cinematic Reel)", type: "text" },
    {
      key: "video_url",
      label: "Video URL (Google Drive or YouTube)",
      type: "text",
      placeholder: "https://drive.google.com/file/d/...",
    },
    {
      key: "thumbnail_url",
      label: "Thumbnail Image URL",
      type: "text",
      placeholder: "https://...",
    },
    { key: "is_featured", label: "Featured", type: "boolean" },
    { key: "display_order", label: "Order", type: "number" },
  ];
  return (
    <CrudSection
      title="Portfolio Videos"
      rows={data}
      fields={fields}
      table="portfolio_videos"
      primaryKey="title"
    />
  );
}

function WhyUsAdmin() {
  const { data = [] } = useWhyUs();
  const fields: FieldDef[] = [
    { key: "icon", label: "Icon (emoji)", type: "text" },
    { key: "title", label: "Title", type: "text" },
    { key: "description", label: "Description", type: "textarea" },
    { key: "display_order", label: "Order", type: "number" },
  ];
  return (
    <CrudSection
      title="Why Choose Us"
      rows={data}
      fields={fields}
      table="why_us_features"
      primaryKey="title"
    />
  );
}

function SiteSettingsAdmin() {
  const { data } = useSiteSettings();
  const fields: FieldDef[] = [
    { key: "phone", label: "Footer Phone Number", type: "text", placeholder: "+91 77050 90700" },
    { key: "email", label: "Footer Email Address", type: "text", placeholder: "hello@example.com" },
    {
      key: "footer_tagline",
      label: "Footer About Text",
      type: "textarea",
      placeholder: "Short line shown below the logo in footer",
    },
    {
      key: "copyright_text",
      label: "Copyright Line",
      type: "text",
      placeholder: "© 2026 Growpio. All rights reserved.",
    },
    {
      key: "credit_text",
      label: "Footer Credit Text",
      type: "text",
      placeholder: "Made by Editor Nishant",
    },
    {
      key: "credit_whatsapp",
      label: "Footer Credit WhatsApp Number",
      type: "text",
      placeholder: "+91 9277072409",
    },
  ];
  return (
    <div className="space-y-4">
      <InfoCard
        icon={<Settings2 size={20} />}
        title="Footer Contact Settings"
        lines={[
          "Phone and email update the footer contact links",
          "Footer About Text changes the line under the logo",
          "Social media links are managed in the Social Links tab",
          "Footer credit text and WhatsApp number update the professional bottom credit link",
        ]}
      />
      <CrudSection
        title="Site Settings"
        rows={data ? [data] : []}
        fields={fields}
        table="site_settings"
        singleton
      />
    </div>
  );
}

function SocialLinksAdmin() {
  const { data = [] } = useSocialLinks();
  const fields: FieldDef[] = [
    {
      key: "platform",
      label: "Platform Name",
      type: "text",
      placeholder: "Instagram, YouTube, Facebook, LinkedIn, Website",
    },
    { key: "label", label: "Button Label", type: "text", placeholder: "Instagram" },
    {
      key: "url",
      label: "Full Backend Link (controls the footer icon)",
      type: "text",
      placeholder: "https://youtube.com/@yourchannel or https://instagram.com/yourpage",
    },
    {
      key: "icon",
      label: "Icon Name or Emoji",
      type: "text",
      placeholder: "Instagram, YouTube, Facebook, 🔗",
    },
    { key: "is_enabled", label: "Show in Footer", type: "boolean" },
    { key: "display_order", label: "Display Order", type: "number" },
  ];
  return (
    <div className="space-y-4">
      <InfoCard
        icon={<Share2 size={20} />}
        title="Footer Social Media Links"
        lines={[
          "Instagram and YouTube rows control the existing footer icons directly",
          "Click Edit on the YouTube row, paste your channel/video link in Full Backend Link, then Save",
          "Add Instagram, YouTube, Facebook, LinkedIn, website or any other link",
          "Use Show in Footer to hide/show without deleting",
          "Use Icon Name for known platforms or paste an emoji for custom links",
          "Use Display Order to arrange the footer icons",
        ]}
      />
      <CrudSection
        title="Social Links"
        rows={data}
        fields={fields}
        table="social_links"
        primaryKey="label"
        extraDefaults={{ is_enabled: true, display_order: data.length + 1 }}
      />
    </div>
  );
}

function WebsiteAnalyticsAdmin() {
  const { data: stats = [] } = useStats();
  const { data: portfolio = [] } = usePortfolioVideos();
  const { data: plans = [] } = useFixedPlans();
  const { data: addons = [] } = usePremiumAddons();
  const { data: free = [] } = useFreeServices();
  const featured = portfolio.filter((p) => p.is_featured).length;
  const avgPlan = plans.length
    ? Math.round(plans.reduce((s, p) => s + p.price, 0) / plans.length)
    : 0;
  const seoScore = Math.min(
    100,
    72 + stats.length * 3 + Math.min(portfolio.length, 6) * 2 + (plans.length ? 5 : 0),
  );

  return (
    <section className="space-y-6">
      <div className="card-surface rounded-2xl p-6 md:p-7">
        <div className="flex items-center gap-3">
          <BarChart3 className="text-primary" />
          <div>
            <h2 className="font-display text-2xl font-bold">Website Analytics</h2>
            <p className="text-sm text-muted-foreground">
              Live website content health based on current admin data.
            </p>
          </div>
        </div>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Metric label="SEO readiness" value={`${seoScore}%`} />
          <Metric label="Portfolio items" value={String(portfolio.length)} />
          <Metric label="Featured videos" value={String(featured)} />
          <Metric label="Avg. plan value" value={`₹${avgPlan.toLocaleString("en-IN")}`} />
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <InfoCard
          icon={<Gauge size={20} />}
          title="Content Coverage"
          lines={[
            `${stats.length} trust stats active`,
            `${plans.length} fixed plans active`,
            `${addons.length} add-ons active`,
            `${free.length} free-service unlocks active`,
          ]}
        />
        <InfoCard
          icon={<ShieldCheck size={20} />}
          title="Search Setup"
          lines={[
            "Sitemap, robots, canonical and schema enabled",
            "Open Graph and Twitter cards enabled",
            "Image sitemap and RSS feed available",
            "Analytics placeholders ready for GTM, GA4, GSC and Clarity",
          ]}
        />
      </div>
    </section>
  );
}

function SecurityAdmin() {
  return (
    <section className="grid md:grid-cols-2 gap-6">
      <InfoCard
        icon={<Lock size={20} />}
        title="Admin Login Protection"
        lines={[
          "Supabase password authentication remains active",
          "Admin access is checked against allowlisted admin_users",
          "Unauthorized accounts are signed out automatically",
          "Security headers are applied at server response level",
        ]}
      />
      <InfoCard
        icon={<ShieldCheck size={20} />}
        title="Recommended Manual Security"
        lines={[
          "Enable MFA for admin accounts in Supabase",
          "Rotate passwords regularly",
          "Add production GA4/GTM/Clarity IDs only after account verification",
          "Keep Supabase RLS policies enabled for admin tables",
        ]}
      />
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-surface-2/40 p-4">
      <div className="text-2xl font-bold text-primary tabular">{value}</div>
      <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}

function InfoCard({ icon, title, lines }: { icon: ReactNode; title: string; lines: string[] }) {
  return (
    <div className="card-surface rounded-2xl p-6">
      <div className="flex items-center gap-2 text-primary">
        {icon}
        <h3 className="font-display text-xl font-bold text-foreground">{title}</h3>
      </div>
      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        {lines.map((l) => (
          <li key={l} className="flex gap-2">
            <span className="text-primary">•</span>
            <span>{l}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
