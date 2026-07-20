import { useEffect, useState } from "react";
import { X, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { submitLead } from "@/lib/leads";
import { site } from "@/lib/site-config";

export type PlanData = {
  reels: number;
  long_videos: number;
  reel_total: number;
  long_video_total: number;
  addons: { title: string; price: number }[];
  free_unlocked: { title: string; value: number; icon?: string }[];
  total_amount: number;
  plan_summary: string;
};

const formatCurrency = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

function buildWhatsAppMessage({
  name,
  phone,
  email,
  planData,
}: {
  name: string;
  phone: string;
  email?: string;
  planData: PlanData;
}) {
  const lines = [
    `🏠 *New Lead — ${site.brandName}*`,
    "",
    `👤 *Name:* ${name}`,
    `📞 *Phone:* ${phone}`,
  ];

  if (email) lines.push(`📧 *Email:* ${email}`);

  lines.push("", "📹 *Custom Plan Details:*");

  if (planData.reels > 0) {
    lines.push(`• Reels: ${planData.reels}/month @ ${formatCurrency(planData.reel_total)}`);
  }

  if (planData.long_videos > 0) {
    lines.push(
      `• Long Videos: ${planData.long_videos}/month @ ${formatCurrency(planData.long_video_total)}`,
    );
  }

  if (planData.addons.length > 0) {
    lines.push("", `✨ *Premium Add-ons (${planData.addons.length}):*`);
    planData.addons.forEach((addon) => {
      lines.push(`• ${addon.title} — ${formatCurrency(addon.price)}`);
    });
  }

  if (planData.free_unlocked.length > 0) {
    const freeTotal = planData.free_unlocked.reduce((sum, item) => sum + item.value, 0);
    lines.push("", `🎁 *Free Services Unlocked (${planData.free_unlocked.length}):*`);
    planData.free_unlocked.forEach((service) => {
      lines.push(
        `• ${service.icon ? `${service.icon} ` : ""}${service.title} — worth ${formatCurrency(service.value)}`,
      );
    });
    lines.push(`• Total Free Value: ${formatCurrency(freeTotal)}`);
  }

  lines.push(
    "",
    `💰 *Monthly Total: ${formatCurrency(planData.total_amount)}*`,
    "",
    "_Sent from growpio.vercel.app_",
  );

  return lines.join("\n");
}

export function LeadModal({
  open,
  onClose,
  planData,
}: {
  open: boolean;
  onClose: () => void;
  planData: PlanData;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !loading && onClose();
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose, loading]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const validate = () => {
    const e: typeof errors = {};
    if (!name.trim() || name.trim().length < 2) e.name = "Please enter your name";
    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 10) e.phone = "Enter a valid phone number";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Invalid email";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await submitLead({
        name: name.trim().slice(0, 120),
        phone: phone.trim().slice(0, 30),
        email: email.trim() ? email.trim().slice(0, 255) : undefined,
        reels: planData.reels,
        long_videos: planData.long_videos,
        addons: planData.addons,
        total_amount: planData.total_amount,
        plan_summary: planData.plan_summary,
      });
      toast.success("Enquiry sent — we'll reach out within 24 hours.");

      // WhatsApp deep link with the same real plan data saved in the lead backend.
      const msg = encodeURIComponent(
        buildWhatsAppMessage({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          planData,
        }),
      );
      const wa = `https://wa.me/${site.whatsappNumber.replace(/\D/g, "")}?text=${msg}`;
      window.open(wa, "_blank", "noopener");

      setName("");
      setPhone("");
      setEmail("");
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const formatPhone = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 15);
    if (d.length <= 5) return d;
    if (d.length <= 10) return `${d.slice(0, 5)} ${d.slice(5)}`;
    return `+${d.slice(0, d.length - 10)} ${d.slice(-10, -5)} ${d.slice(-5)}`;
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] grid place-items-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
            onClick={() => !loading && onClose()}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md card-surface rounded-2xl p-6 md:p-8"
          >
            <button
              onClick={onClose}
              disabled={loading}
              className="absolute top-4 right-4 h-9 w-9 grid place-items-center rounded-full hover:bg-surface-2 transition"
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <h3 className="font-display text-2xl font-bold">Get Your Custom Plan</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              We'll reach out within 24 hours to finalise.
            </p>

            <form onSubmit={onSubmit} className="mt-5 space-y-4">
              <Field
                label="Full Name"
                value={name}
                onChange={setName}
                error={errors.name}
                placeholder="Your name"
              />
              <Field
                label="Phone Number"
                value={phone}
                onChange={(v) => setPhone(formatPhone(v))}
                error={errors.phone}
                placeholder="+91 98765 43210"
                inputMode="tel"
              />
              <Field
                label="Email (optional)"
                value={email}
                onChange={setEmail}
                error={errors.email}
                placeholder="you@example.com"
                type="email"
              />

              <div className="rounded-lg bg-surface-2/60 border border-border px-3 py-2 text-xs text-muted-foreground">
                {planData.plan_summary}
                {planData.free_unlocked.length > 0 && (
                  <span className="mt-1 block text-primary">
                    {planData.free_unlocked.length} free service(s) unlocked · ₹
                    {planData.free_unlocked
                      .reduce((sum, item) => sum + item.value, 0)
                      .toLocaleString("en-IN")}{" "}
                    free value
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-full bg-primary text-primary-foreground font-semibold hover:brightness-110 active:scale-[0.98] transition disabled:opacity-70 inline-flex items-center justify-center gap-2"
              >
                {loading && <Loader2 className="animate-spin" size={16} />}
                Submit Enquiry →
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
  inputMode,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  inputMode?: "tel" | "text" | "email";
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
      <input
        type={type}
        inputMode={inputMode}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1.5 w-full h-11 rounded-lg bg-input border border-border px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition"
      />
      {error && <span className="mt-1 text-xs text-destructive">{error}</span>}
    </label>
  );
}
