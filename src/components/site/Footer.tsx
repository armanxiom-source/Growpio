import { Facebook, Globe, Instagram, Linkedin, Mail, Phone, Twitter, Youtube } from "lucide-react";
import { site } from "@/lib/site-config";
import { useSiteSettings, useSocialLinks, type SocialLink } from "@/hooks/use-content";
import { useTheme } from "./ThemeToggle";

const CREDIT_WHATSAPP_FALLBACK = "+91 9277072409";
const CREDIT_TEXT_FALLBACK = "Made by Editor Nishant";

const fallbackSocialLinks: SocialLink[] = [
  {
    id: "instagram",
    platform: "instagram",
    label: "Instagram",
    url: site.instagram,
    icon: "Instagram",
    is_enabled: true,
    display_order: 1,
  },
  {
    id: "youtube",
    platform: "youtube",
    label: "YouTube",
    url: site.youtube,
    icon: "YouTube",
    is_enabled: true,
    display_order: 2,
  },
];

function SocialIcon({ link }: { link: SocialLink }) {
  const key = `${link.platform} ${link.label} ${link.icon}`.toLowerCase();
  const props = { size: 16, "aria-hidden": true } as const;

  if (key.includes("instagram")) return <Instagram {...props} />;
  if (key.includes("youtube")) return <Youtube {...props} />;
  if (key.includes("facebook")) return <Facebook {...props} />;
  if (key.includes("linkedin")) return <Linkedin {...props} />;
  if (key.includes("twitter") || key.includes("x.com")) return <Twitter {...props} />;
  if (link.icon && link.icon.length <= 3) return <span aria-hidden="true">{link.icon}</span>;
  return <Globe {...props} />;
}

export function Footer() {
  const { theme } = useTheme();
  const { data: settings } = useSiteSettings();
  const { data: socialLinks = [] } = useSocialLinks();
  const phone = settings?.phone ?? site.phoneNumber;
  const email = settings?.email ?? site.email;
  const tagline =
    settings?.footer_tagline ??
    `${site.tagline}. Premium real estate media, branding & marketing across ${site.city}.`;
  const copyright =
    settings?.copyright_text ??
    `© ${new Date().getFullYear()} ${site.brandName}. All rights reserved.`;
  const logoSrc = theme === "light" ? site.logoDark : site.logoStandard;
  const creditText = settings?.credit_text || CREDIT_TEXT_FALLBACK;
  const creditWhatsApp = settings?.credit_whatsapp || CREDIT_WHATSAPP_FALLBACK;
  const creditHref = `https://wa.me/${creditWhatsApp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hi ${creditText}, I saw your work on Growpio.`,
  )}`;
  const activeSocialLinks = (socialLinks.length ? socialLinks : fallbackSocialLinks).filter(
    (link) => link.is_enabled && link.url,
  );

  return (
    <footer className="relative border-t border-border py-12 mt-10">
      <div className="mx-auto max-w-7xl px-5 md:px-8 grid md:grid-cols-3 gap-8">
        <div>
          <img src={logoSrc} alt={`${site.brandName} logo`} className="h-10 w-auto" />
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">{tagline}</p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Navigate</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href="#builder" className="hover:text-primary transition">
                Pricing
              </a>
            </li>
            <li>
              <a href="#plans" className="hover:text-primary transition">
                Plans
              </a>
            </li>
            <li>
              <a href="#work" className="hover:text-primary transition">
                Work
              </a>
            </li>
            <li>
              <a href="#why" className="hover:text-primary transition">
                Why Us
              </a>
            </li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Contact</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 hover:text-primary transition"
              >
                <Phone size={14} /> {phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 hover:text-primary transition"
              >
                <Mail size={14} /> {email}
              </a>
            </li>
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {activeSocialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener"
                aria-label={link.label || link.platform}
                title={link.label || link.platform}
                className="h-10 w-10 grid place-items-center rounded-full border border-border hover:border-primary hover:text-primary transition"
              >
                <SocialIcon link={link} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 md:px-8 mt-10 pt-6 border-t border-border text-xs text-muted-foreground flex flex-wrap items-center justify-between gap-2">
        <span>{copyright}</span>
        <a
          href={creditHref}
          target="_blank"
          rel="noopener"
          className="hover:text-primary transition"
        >
          {creditText}
        </a>
      </div>
    </footer>
  );
}
