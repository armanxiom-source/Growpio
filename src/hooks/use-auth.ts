import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Session, User } from "@supabase/supabase-js";

export type AuthState = {
  session: Session | null;
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
};

export async function checkIsAdmin(userId: string): Promise<boolean> {
  const { data, error } = await (supabase as any)
    .from("admin_users")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;
  return !!data;
}

export function useAuth(): AuthState {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadSession(nextSession: Session | null) {
      if (!active) return;
      setLoading(true);
      setSession(nextSession);

      if (!nextSession?.user?.id) {
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      try {
        const admin = await checkIsAdmin(nextSession.user.id);
        if (!active) return;
        setIsAdmin(admin);
      } catch (error) {
        if (!active) return;
        console.error("[Admin Auth] Failed to verify admin access", error);
        setIsAdmin(false);
      } finally {
        if (active) setLoading(false);
      }
    }

    const { data: sub } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      void loadSession(nextSession);
    });

    supabase.auth.getSession().then(({ data }) => {
      void loadSession(data.session);
    });

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  return { session, user: session?.user ?? null, loading, isAdmin };
}

export async function signOut() {
  await supabase.auth.signOut();
}
