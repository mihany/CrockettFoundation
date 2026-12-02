import Link from "next/link";
import type { SiteSettings } from "@/content/types";
import { NAV_ITEMS, asset } from "@/lib/site";
import { Container } from "./Container";


const ICONS: Record<string, string> = {
  Instagram:
    "M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  LinkedIn:
    "M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z",
};

interface SiteFooterProps {
  settings: SiteSettings;
}

export function SiteFooter({ settings }: SiteFooterProps) {
  const { ein } = settings;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink/10 bg-cream">
      <Container className="flex flex-col gap-8 py-12">
        <Link href="/" className="inline-block self-start">
          {/* Plain <img> + asset(): next/image doesn't apply the basePath to src. */}
          <img
            src={asset("/images/logo.webp")}
            alt={settings.orgName}
            width={1301}
            height={669}
            className="h-16 w-auto"
          />
        </Link>

        <p className="max-w-prose font-display text-lg text-ink">{settings.footerNote}</p>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="text-ink hover:text-gold-primary">
              {item.label}
            </Link>
          ))}
        </nav>

        {settings.socialLinks.length > 0 && (
          <ul className="flex gap-4" aria-label="Social media">
            {settings.socialLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${settings.orgName} on ${link.label}`}
                  className="text-ink hover:text-gold-primary"
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
                    <path d={ICONS[link.label]} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-col gap-2 text-sm text-ink-muted">
          <a
            href={`mailto:${settings.contactEmail}`}
            className="text-gold-primary underline underline-offset-2"
          >
            {settings.contactEmail}
          </a>
          {/* Omitted entirely while ein is null, rather than printing placeholder text. */}
          {ein !== null && (
            <p>{settings.orgName} is a 501(c)(3) nonprofit organization. EIN: {ein}</p>
          )}
          <Link href="/privacy" className="text-gold-primary underline underline-offset-2">
            Privacy policy
          </Link>
          <p>
            © {year} {settings.orgName}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
