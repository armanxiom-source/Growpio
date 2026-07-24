import { createFileRoute, Outlet, useNavigate, Link, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth, signOut } from "@/hooks/use-auth";
import { LogOut } from "lucide-react";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
  ssr: false,
});

function AdminLayout() {
  const nav = useNavigate();
  const { session, isAdmin, loading, user } = useAuth();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const onLogin = path === "/admin/login";

  useEffect(() => {
    if (loading || onLogin) return;

    if (!session) {
      nav({ to: "/admin/login" });
      return;
    }

    if (!isAdmin) {
      signOut().then(() => nav({ to: "/admin/login" }));
    }
  }, [loading, session, isAdmin, onLogin, nav]);

  if (onLogin) return <Outlet />;

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center bg-background text-muted-foreground">
        Verifying admin access…
      </div>
    );
  }

  if (!session || !isAdmin) {
    return (
      <div className="min-h-screen grid place-items-center bg-background text-muted-foreground">
        Redirecting to admin login…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <aside className="w-60 shrink-0 border-r border-border p-5 hidden md:flex md:flex-col gap-2 sticky top-0 h-screen">
        <div className="font-display text-xl font-extrabold mb-6">Growpio Admin</div>
        <NavItem to="/admin" label="Dashboard" />
        <div className="mt-auto pt-4 border-t border-border text-xs text-muted-foreground">
          <div className="truncate mb-2">{user?.email}</div>
          <button
            onClick={async () => {
              await signOut();
              nav({ to: "/admin/login" });
            }}
            className="inline-flex items-center gap-2 text-sm hover:text-primary"
          >
            <LogOut size={14} /> Log out
          </button>
        </div>
      </aside>
      <div className="flex-1 min-w-0">
        <header className="md:hidden border-b border-border p-4 flex items-center justify-between">
          <div className="font-display font-bold">Growpio Admin</div>
          <button
            onClick={async () => {
              await signOut();
              nav({ to: "/admin/login" });
            }}
            className="text-sm text-muted-foreground"
          >
            Log out
          </button>
        </header>
        <Outlet />
      </div>
    </div>
  );
}

function NavItem({ to, label }: { to: string; label: string }) {
  return (
    <Link
      to={to}
      className="px-3 py-2 rounded-lg text-sm hover:bg-surface-2 [&.active]:bg-primary/10 [&.active]:text-primary"
    >
      {label}
    </Link>
  );
}
