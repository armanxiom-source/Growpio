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
  const M = 48;
  let y = 56;

  // Header
  doc.setFillColor(20, 22, 28);
  doc.rect(0, 0, W, 90, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text(site.brandName, M, 44);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(180, 180, 190);
  doc.text(site.tagline + " — " + site.city, M, 62);
  doc.text(new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" }), W - M, 62, { align: "right" });

  y = 130;
  doc.setTextColor(30, 30, 30);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("Custom Plan Quotation", M, y);
  y += 26;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(90, 90, 100);
  doc.text("Prepared based on your selected configuration.", M, y);
  y += 30;

  const line = (label: string, amount: string, bold = false) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(bold ? 12 : 11);
    doc.setTextColor(bold ? 20 : 60, bold ? 20 : 60, bold ? 20 : 70);
    doc.text(label, M, y);
    doc.text(amount, W - M, y, { align: "right" });
    y += 20;
  };
  const sep = () => {
    doc.setDrawColor(220, 220, 225);
    doc.line(M, y, W - M, y);
    y += 14;
  };

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Monthly Videos", M, y);
  y += 18;
  line(`Short Reels × ${q.reels}`, `₹${q.reelTotal.toLocaleString("en-IN")}`);
  line(`Long Videos × ${q.longVideos}`, `₹${q.longTotal.toLocaleString("en-IN")}`);
  sep();

  if (q.addons.length) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Add-ons", M, y);
    y += 18;
    q.addons.forEach((a) => line(a.title, `₹${a.price.toLocaleString("en-IN")}`));
    sep();
  }

  if (q.freeUnlocked.length) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(40, 140, 100);
    doc.text("Unlocked FREE Services", M, y);
    y += 18;
    q.freeUnlocked.forEach((f) =>
      line(`✓ ${f.title}`, `FREE (₹${f.value.toLocaleString("en-IN")} value)`),
    );
    sep();
  }

  y += 6;
  doc.setFillColor(20, 22, 28);
  doc.rect(M - 12, y - 16, W - 2 * M + 24, 44, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Total / Month", M, y + 12);
  doc.text(`₹${q.total.toLocaleString("en-IN")}`, W - M, y + 12, { align: "right" });
  y += 60;

  doc.setTextColor(120, 120, 130);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(`${site.brandName}  •  ${site.phoneNumber}  •  ${site.email}`, M, doc.internal.pageSize.getHeight() - 36);
  doc.text("Quotation valid for 14 days.", W - M, doc.internal.pageSize.getHeight() - 36, { align: "right" });

  doc.save(`${site.brandName.replace(/\s+/g, "-")}-Quotation.pdf`);
}
