import { Instagram, Youtube, Mail, Phone } from "lucide-react";
import { site } from "@/lib/site-config";
import { useTheme } from "./ThemeToggle";
import { useSiteSettings } from "@/hooks/use-content";



export function Footer() {
  const { theme } = useTheme();
  const { data: settings } = useSiteSettings();
  const phone = settings?.phone ?? site.phoneNumber;
  const email = settings?.email ?? site.email;
  const tagline = settings?.footer_tagline ?? `${site.tagline}. Premium real estate media, branding & marketing across ${site.city}.`;
  const copyright = settings?.copyright_text ?? `© ${new Date().getFullYear()} ${site.brandName}. All rights reserved.`;
  const logoSrc = theme === "light" ? site.logoDark : site.logoStandard;

  return (
    <footer className="relative border-t border-border py-12 mt-10">
      <div className="mx-auto max-w-7xl px-5 md:px-8 grid md:grid-cols-3 gap-8">
        <div>
          <img src={logoSrc} alt={`${site.brandName} logo`} className="h-10 w-auto" />
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            {site.tagline}. Premium real estate media, branding & marketing across {site.city}.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Navigate</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#builder" className="hover:text-primary transition">Pricing</a></li>
            <li><a href="#plans" className="hover:text-primary transition">Plans</a></li>
            <li><a href="#work" className="hover:text-primary transition">Work</a></li>
            <li><a href="#why" className="hover:text-primary transition">Why Us</a></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Contact</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`tel:${site.phoneNumber.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 hover:text-primary transition">
                <Phone size={14} /> {site.phoneNumber}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-primary transition">
                <Mail size={14} /> {site.email}
              </a>
            </li>
          </ul>
          <div className="mt-4 flex items-center gap-2">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
              className="h-10 w-10 grid place-items-center rounded-full border border-border hover:border-primary hover:text-primary transition"
            >
              <Instagram size={16} />
            </a>
            <a
              href={site.youtube}
              target="_blank"
              rel="noopener"
              aria-label="YouTube"
              className="h-10 w-10 grid place-items-center rounded-full border border-border hover:border-primary hover:text-primary transition"
            >
              <Youtube size={16} />
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 md:px-8 mt-10 pt-6 border-t border-border text-xs text-muted-foreground flex flex-wrap items-center justify-between gap-2">
        <span>© {new Date().getFullYear()} {site.brandName}. All rights reserved.</span>
        <span>Made with intent.</span>
      </div>
    </footer>
  );
}
