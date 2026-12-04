import type { ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/data/site";
import { siteCopy } from "@/data/site-copy";
import type { Locale } from "@/lib/locale";
import "@/app/globals.css";

export function SiteLayout({ locale, children }: { locale: Locale; children: ReactNode }) {
  const copy = siteCopy[locale];
  return (
    <html lang={locale}>
      <body id="top">
        <SiteHeader locale={locale} />
        {children}
        <footer className="site-footer">
          <div className="site-width footer-content">
            <span>{copy.name}</span>
            <div className="footer-links">
              <a href={profile.privacyPolicy} target="_blank" rel="noopener noreferrer">{copy.privacy}</a>
              <a href="#top">{copy.backToTop} <span aria-hidden="true">↑</span></a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
