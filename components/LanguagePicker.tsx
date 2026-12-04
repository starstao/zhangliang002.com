"use client";

import { useEffect, type ChangeEvent } from "react";
import {
  homePaths,
  isLocale,
  languagePreferenceKey,
  type Locale,
} from "@/lib/locale";

export function LanguagePicker({ locale, label }: { locale: Locale; label: string }) {
  useEffect(() => {
    if (locale !== "zh-CN") return;

    const { search, hash } = window.location;
    const requested = new URLSearchParams(search).get("lang");
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(languagePreferenceKey);
    } catch {
      // The browser preference still works when storage is unavailable.
    }

    const browserLanguage = (navigator.language || "zh").toLowerCase().split("-")[0];
    const preferred = [requested, stored].find(isLocale) ?? (browserLanguage === "zh" ? "zh-CN" : "en");
    if (preferred === "en") window.location.replace(homePaths.en + search + hash);
  }, [locale]);

  function changeLanguage(event: ChangeEvent<HTMLSelectElement>) {
    const next = event.currentTarget.value;
    if (!isLocale(next) || next === locale) return;

    const { search, hash } = window.location;
    const params = new URLSearchParams(search);
    params.delete("lang");

    try {
      window.localStorage.setItem(languagePreferenceKey, next);
    } catch {
      params.set("lang", next);
    }

    const query = params.size === 0 ? "" : "?" + params.toString();
    window.location.assign(homePaths[next] + query + hash);
  }

  return (
    <label className="language-picker">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18" />
      </svg>
      <select aria-label={label} value={locale} onChange={changeLanguage}>
        <option value="zh-CN" lang="zh-CN">简体中文</option>
        <option value="en" lang="en">English</option>
      </select>
    </label>
  );
}
