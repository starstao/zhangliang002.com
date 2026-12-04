"use client";

import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";
import { LanguagePicker } from "@/components/LanguagePicker";
import { PlatformLink } from "@/components/PlatformLink";
import { profile } from "@/data/site";
import { siteCopy } from "@/data/site-copy";
import { homePaths, type Locale } from "@/lib/locale";

export function SiteHeader({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale];
  const home = homePaths[locale];

  function returnHome(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        window.location.pathname !== home) return;

    event.preventDefault();
    if (window.location.hash) {
      window.history.replaceState(window.history.state, "", home + window.location.search);
    }
    window.scrollTo({ top: 0 });
  }

  return (
    <header className="site-header">
      <div className="site-width header-content">
        <Link className="brand" href={home} onClick={returnHome}>
          <Image src={profile.avatar} width={40} height={40} alt="" />
          <span>{copy.name}</span>
        </Link>

        <nav className="main-nav" aria-label={copy.navigation}>
          <Link href={home} aria-current="page" onClick={returnHome}>{copy.home}</Link>
          <a href="#games">{copy.games}</a>
        </nav>

        <div className="header-tools">
          <nav className="profile-links" aria-label={copy.platforms}>
            {profile.platforms.map((destination) => {
              const label = locale === "en" && destination.platform === "bilibili" ? "Bilibili" : destination.label;
              return (
                <PlatformLink
                  key={destination.platform}
                  destination={{ ...destination, label }}
                  accessibleLabel={copy.profileLink(label)}
                  className="profile-link"
                />
              );
            })}
          </nav>
          <LanguagePicker locale={locale} label={copy.language} />
        </div>
      </div>
    </header>
  );
}
