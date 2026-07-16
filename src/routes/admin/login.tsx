import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { site } from "@/lib/site-config";

export const Route = createFileRoute("/admin/login")({
  component: AdminLogin,
  ssr: false,
});

function AdminLogin() {
  const nav = useNavigate();
  const { session, isAdmin, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && session && isAdmin) nav({ to: "/admin" });
  }, [session, isAdmin, loading, nav]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setSubmitting(false);
    if (error) { setError(error.message); return; }
    // isAdmin check happens via redirect effect
    setTimeout(async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { setError("Sign-in failed."); return; }
      const { data: admin } = await (supabase as any).from("admin_users").select("user_id").eq("user_id", user.id).maybeSingle();
      if (!admin) {
        await supabase.auth.signOut();
        setError("This account is not authorized as admin.");
        return;
      }
      nav({ to: "/admin" });
    }, 100);
  }

  return (
    <main className="min-h-screen grid place-items-center bg-background text-foreground px-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm card-surface rounded-2xl p-8 space-y-5">
        <div className="text-center">
          <img src={site.logoStandard} alt="Growpio" className="h-10 mx-auto" />
          <h1 className="mt-4 font-display text-2xl font-bold">Admin Sign In</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage site content</p>
        </div>
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wider text-muted-foreground">Email</label>
          <input type="email" required value={email} onChange={(e)=>setEmail(e.target.value)}
            className="w-full h-11 rounded-lg bg-surface-2 border border-border px-3 focus:outline-none focus:border-primary" />
        </div>
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wider text-muted-foreground">Password</label>
          <input type="password" required value={password} onChange={(e)=>setPassword(e.target.value)}
            className="w-full h-11 rounded-lg bg-surface-2 border border-border px-3 focus:outline-none focus:border-primary" />
        </div>
        {error && <div className="text-sm text-red-500 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">{error}</div>}
        <button disabled={submitting} type="submit"
          className="w-full h-11 rounded-full bg-primary text-primary-foreground font-semibold disabled:opacity-50 hover:brightness-110 transition">
          {submitting ? "Signing in…" : "Sign in"}
        </button>
        <p className="text-xs text-muted-foreground text-center">
          Access is limited to allowlisted admin accounts.
        </p>
      </form>
    </main>
  );
}
