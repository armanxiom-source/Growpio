import { site } from "@/lib/site-config";

export function WhatsAppFAB() {
  const num = site.whatsappNumber.replace(/\D/g, "");
  const msg = encodeURIComponent(`Hi ${site.brandName}, I'd like to know more about your real estate reels.`);
  return (
    <a
      href={`https://wa.me/${num}?text=${msg}`}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-24 md:bottom-6 right-4 md:right-6 z-40 h-14 w-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-2xl hover:scale-105 transition-transform animate-breathe"
    >
      <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M20.5 3.5A11 11 0 0 0 3.6 17.3L2 22l4.9-1.6A11 11 0 1 0 20.5 3.5Zm-8.5 17a9 9 0 0 1-4.6-1.3l-.3-.2-2.9 1 1-2.8-.2-.3A9 9 0 1 1 12 20.5Zm5.2-6.8c-.3-.2-1.7-.9-2-.9-.2-.1-.4-.1-.6.2s-.7.9-.9 1.1-.3.2-.6 0a7.4 7.4 0 0 1-3.7-3.2c-.3-.5.3-.5.8-1.5.1-.2 0-.4 0-.5s-.6-1.5-.9-2-.5-.4-.6-.4h-.5c-.2 0-.5.1-.7.3a3 3 0 0 0-1 2.3c0 1.4 1 2.7 1.2 2.9s2.1 3.2 5.1 4.4c.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4s.3-1.2.2-1.4-.3-.2-.5-.3Z" />
      </svg>
    </a>
  );
}
