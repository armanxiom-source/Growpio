import { supabase } from "@/integrations/supabase/client";

export type LeadInput = {
  name: string;
  phone: string;
  email?: string;
  reels: number;
  long_videos: number;
  addons: { title: string; price: number }[];
  total_amount: number;
  plan_summary: string;
};

export async function submitLead(input: LeadInput) {
  const { error } = await supabase.from("leads" as never).insert(input as never);
  if (error) throw new Error(error.message);
}
