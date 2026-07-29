import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type HeroContent = {
  id: string;
  badge_text: string;
  headline: string;
  subheadline: string;
  cta_primary_text: string;
  cta_primary_link: string;
  cta_secondary_text: string;
  cta_secondary_link: string;
};
export type Stat = { id: string; label: string; value: string; display_order: number };
export type PlanBuilderSettings = {
  id: string;
  price_per_reel: number;
  price_per_long_video: number;
};
export type FreeService = {
  id: string;
  icon: string;
  title: string;
  description: string;
  unlock_at_reels: number;
  value_price: number;
  display_order: number;
};
export type PremiumAddon = {
  id: string;
  icon: string;
  title: string;
  description: string;
  price: number;
  display_order: number;
};
export type FixedPlan = {
  id: string;
  plan_name: string;
  tagline: string;
  price: number;
  badge_text: string | null;
  cta_text: string;
  display_order: number;
};
export type FixedPlanFeature = {
  id: string;
  plan_id: string;
  feature_text: string;
  display_order: number;
};
export type PortfolioVideo = {
  id: string;
  title: string;
  category: string;
  video_type_label: string;
  video_url: string;
  thumbnail_url: string;
  is_featured: boolean;
  display_order: number;
};
export type WhyUsFeature = {
  id: string;
  icon: string;
  title: string;
  description: string;
  display_order: number;
};
export type SiteSettings = {
  id: string;
  phone: string;
  email: string;
  footer_tagline: string;
  copyright_text: string;
  credit_text?: string | null;
  credit_whatsapp?: string | null;
};
export type SocialLink = {
  id: string;
  platform: string;
  label: string;
  url: string;
  icon: string;
  is_enabled: boolean;
  display_order: number;
};

const TABLES = [
  "hero_content",
  "stats",
  "plan_builder_settings",
  "free_services",
  "premium_addons",
  "fixed_plans",
  "fixed_plan_features",
  "portfolio_videos",
  "why_us_features",
  "site_settings",
  "social_links",
] as const;

async function fetchOrdered<T>(table: string): Promise<T[]> {
  const { data, error } = await (supabase as any)
    .from(table)
    .select("*")
    .order("display_order", { ascending: true });
  if (error) throw error;
  return (data ?? []) as T[];
}
async function fetchSingle<T>(table: string): Promise<T | null> {
  const { data, error } = await (supabase as any).from(table).select("*").limit(1).maybeSingle();
  if (error) throw error;
  return (data ?? null) as T | null;
}

export const useHero = () =>
  useQuery({ queryKey: ["hero_content"], queryFn: () => fetchSingle<HeroContent>("hero_content") });
export const useStats = () =>
  useQuery({ queryKey: ["stats"], queryFn: () => fetchOrdered<Stat>("stats") });
export const usePlanBuilderSettings = () =>
  useQuery({
    queryKey: ["plan_builder_settings"],
    queryFn: () => fetchSingle<PlanBuilderSettings>("plan_builder_settings"),
  });
export const useFreeServices = () =>
  useQuery({
    queryKey: ["free_services"],
    queryFn: () => fetchOrdered<FreeService>("free_services"),
  });
export const usePremiumAddons = () =>
  useQuery({
    queryKey: ["premium_addons"],
    queryFn: () => fetchOrdered<PremiumAddon>("premium_addons"),
  });
export const useFixedPlans = () =>
  useQuery({ queryKey: ["fixed_plans"], queryFn: () => fetchOrdered<FixedPlan>("fixed_plans") });
export const useFixedPlanFeatures = () =>
  useQuery({
    queryKey: ["fixed_plan_features"],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("fixed_plan_features")
        .select("*")
        .order("display_order", { ascending: true });
      if (error) throw error;
      return (data ?? []) as FixedPlanFeature[];
    },
  });
export const usePortfolioVideos = () =>
  useQuery({
    queryKey: ["portfolio_videos"],
    queryFn: () => fetchOrdered<PortfolioVideo>("portfolio_videos"),
  });
export const useWhyUs = () =>
  useQuery({
    queryKey: ["why_us_features"],
    queryFn: () => fetchOrdered<WhyUsFeature>("why_us_features"),
  });
export const useSiteSettings = () =>
  useQuery({
    queryKey: ["site_settings"],
    queryFn: () => fetchSingle<SiteSettings>("site_settings"),
  });
export const useSocialLinks = () =>
  useQuery({ queryKey: ["social_links"], queryFn: () => fetchOrdered<SocialLink>("social_links") });

export function useUpsertRow(table: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (row: any) => {
      const { data, error } = await (supabase as any).from(table).upsert(row).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      TABLES.forEach((t) => qc.invalidateQueries({ queryKey: [t] }));
    },
  });
}
export function useDeleteRow(table: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await (supabase as any).from(table).delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      TABLES.forEach((t) => qc.invalidateQueries({ queryKey: [t] }));
    },
  });
}
export function useReorderRow(table: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, display_order }: { id: string; display_order: number }) => {
      const { error } = await (supabase as any).from(table).update({ display_order }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: [table] }),
  });
}

/** Utility: extract Drive/YouTube embed URL from any pasted link. */
export function toEmbedUrl(url: string): string {
  if (!url) return "";
  // Google Drive file
  const drive = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview?autoplay=1`;
  const driveOpen = url.match(/drive\.google\.com\/open\?id=([^&]+)/);
  if (driveOpen) return `https://drive.google.com/file/d/${driveOpen[1]}/preview`;
  // YouTube
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?autoplay=1`;
  const ytEmbed = url.match(/youtube\.com\/embed\/([\w-]+)/);
  if (ytEmbed) return `https://www.youtube.com/embed/${ytEmbed[1]}?autoplay=1`;
  return url;
}
