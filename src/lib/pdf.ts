import jsPDF from "jspdf";
import { site } from "./site-config";

export type QuoteData = {
  reels: number;
  longVideos: number;
  reelTotal: number;
  longTotal: number;
  addons: { title: string; price: number }[];
  freeUnlocked: { title: string; value: number }[];
  total: number;
};

export function exportQuotationPDF(q: QuoteData) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const M = 44;
  const contentW = W - M * 2;
  let y = 54;

  const money = (n: number) => `Rs. ${n.toLocaleString("en-IN")}`;
  const ensureSpace = (needed = 70) => {
    if (y + needed < H - 64) return;
    footer();
    doc.addPage();
    y = 54;
  };
  const wrapped = (text: string, width: number) => doc.splitTextToSize(text, width) as string[];
  const footer = () => {
    doc.setDrawColor(230, 226, 238);
    doc.line(M, H - 54, W - M, H - 54);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(100, 96, 112);
    doc.text(`${site.brandName}  •  ${site.phoneNumber}  •  ${site.email}`, M, H - 36);
    doc.text("Quotation valid for 14 days", W - M, H - 36, { align: "right" });
  };
  const row = (label: string, amount: string, opts: { bold?: boolean; green?: boolean } = {}) => {
    ensureSpace(32);
    const lines = wrapped(label, contentW - 150);
    doc.setFont("helvetica", opts.bold ? "bold" : "normal");
    doc.setFontSize(opts.bold ? 11.5 : 10.5);
    doc.setTextColor(opts.green ? 22 : 42, opts.green ? 132 : 38, opts.green ? 86 : 52);
    doc.text(lines, M, y);
    doc.text(amount, W - M, y, { align: "right", maxWidth: 145 });
    y += Math.max(20, lines.length * 13 + 7);
  };
  const section = (title: string) => {
    ensureSpace(42);
    y += 8;
    doc.setFillColor(247, 242, 255);
    doc.roundedRect(M, y - 18, contentW, 28, 8, 8, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(92, 35, 150);
    doc.text(title, M + 12, y);
    y += 28;
  };

  doc.setFillColor(16, 9, 24);
  doc.rect(0, 0, W, 96, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(255, 255, 255);
  doc.text(site.brandName, M, 42);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(205, 194, 220);
  doc.text(wrapped(`${site.tagline} — ${site.city}`, 300), M, 62);
  doc.text(
    new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" }),
    W - M,
    62,
    { align: "right" },
  );

  y = 132;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(19);
  doc.setTextColor(28, 24, 34);
  doc.text("Custom Plan Quotation", M, y);
  y += 22;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(88, 82, 98);
  doc.text(
    wrapped(
      "Prepared from the exact video quantities, add-ons, and free services selected in the website plan builder.",
      contentW,
    ),
    M,
    y,
  );
  y += 28;

  section("Monthly video production");
  row(`Short videos / reels selected: ${q.reels}`, money(q.reelTotal));
  row(`Long videos selected: ${q.longVideos}`, money(q.longTotal));

  section("Premium add-ons selected");
  if (q.addons.length) q.addons.forEach((a) => row(a.title, money(a.price)));
  else row("No premium add-ons selected", money(0));

  section("Free services unlocked");
  const freeValue = q.freeUnlocked.reduce((s, f) => s + f.value, 0);
  if (q.freeUnlocked.length)
    q.freeUnlocked.forEach((f) => row(f.title, `FREE (${money(f.value)} value)`, { green: true }));
  else row("No free services unlocked yet. Increase reels to unlock bonus services.", money(0));

  ensureSpace(98);
  y += 8;
  doc.setFillColor(16, 9, 24);
  doc.roundedRect(M, y, contentW, 58, 12, 12, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Total monthly investment", M + 16, y + 24);
  doc.setFontSize(18);
  doc.text(money(q.total), W - M - 16, y + 24, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(205, 194, 220);
  doc.text(`Unlocked free-service value: ${money(freeValue)}`, M + 16, y + 43);
  y += 78;

  section("Notes");
  row(
    "Final schedule, shoot dates, locations, revisions, and deliverables are confirmed after discovery call and project brief approval.",
    "",
  );
  footer();
  doc.save(`${site.brandName.replace(/\s+/g, "-")}-Quotation.pdf`);
}
