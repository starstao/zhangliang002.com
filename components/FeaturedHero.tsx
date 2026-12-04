"use client";

import { useEffect, useRef, useState, type ChangeEvent, type KeyboardEvent } from "react";
import { PlatformLink } from "@/components/PlatformLink";
import { featuredGame } from "@/data/site";
import { siteCopy } from "@/data/site-copy";
import type { Locale } from "@/lib/locale";

export function FeaturedHero({ locale }: { locale: Locale }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const volumeButton = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(100);
  const [volumeOpen, setVolumeOpen] = useState(false);
  const [volumeAdjustable, setVolumeAdjustable] = useState(true);
  const [unavailable, setUnavailable] = useState(false);
  const copy = siteCopy[locale];
  const title = featuredGame.title[locale];
  const { trailer } = featuredGame;
  const playbackLabel = playing ? copy.trailer.pause : copy.trailer.play;
  const soundLabel = muted ? copy.trailer.unmute : copy.trailer.mute;
  const visibleVolume = muted ? 0 : volume;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!motionPreference.matches) {
      void video.play().catch(() => {
        // The play button stays available if the browser blocks autoplay.
      });
    }

    function respectMotionPreference(event: MediaQueryListEvent) {
      if (event.matches) video?.pause();
    }

    motionPreference.addEventListener("change", respectMotionPreference);
    return () => motionPreference.removeEventListener("change", respectMotionPreference);
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play().catch(() => {
        // A media load error is reported by the video element.
      });
    } else {
      video.pause();
    }
  }

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setMuted(video.muted);
  }

  function changeVolume(event: ChangeEvent<HTMLInputElement>) {
    const video = videoRef.current;
    if (!video) return;

    const level = event.currentTarget.valueAsNumber;
    if (level > 0) {
      video.volume = level / 100;
      if (Math.round(video.volume * 100) !== level) {
        setVolumeAdjustable(false);
        return;
      }
      setVolume(level);
    }

    video.muted = level === 0;
    setMuted(video.muted);
  }

  function handleVolumeKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape" || !volumeOpen) return;

    event.preventDefault();
    setVolumeOpen(false);
    volumeButton.current?.focus();
  }

  return (
    <section className="hero" aria-labelledby="home-title">
      <video
        id="featured-trailer"
        ref={videoRef}
        className="hero-video"
        src={trailer.src}
        poster={trailer.poster}
        aria-label={trailer.title[locale]}
        preload="none"
        playsInline
        loop
        muted={muted}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setUnavailable(true)}
      />

      <div className="site-width hero-intro">
        <p className="hero-role">{copy.role}</p>
        <h1 id="home-title">{copy.heroName}<span>002</span></h1>
        <p className="hero-statement">{copy.introduction}</p>
      </div>

      <div className="site-width hero-bottom">
        <div className="featured-game">
          <p>{copy.featured}</p>
          <h2>{title}</h2>
        </div>

        <a className="games-jump" href="#games">
          {copy.games}
          <span aria-hidden="true" />
        </a>

        <div className="hero-actions">
          {unavailable ? (
            <p className="trailer-status" role="status">{copy.trailer.unavailable}</p>
          ) : (
            <div className="trailer-controls" aria-label={copy.trailer.controls} role="group">
              <button
                className="trailer-button"
                type="button"
                aria-label={playbackLabel}
                aria-controls="featured-trailer"
                title={playbackLabel}
                onClick={togglePlayback}
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  {playing ? (
                    <path d="M9 5v14m6-14v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  ) : (
                    <path d="M8 5v14l11-7z" fill="currentColor" />
                  )}
                </svg>
              </button>
              <div
                className="volume-control"
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setVolumeOpen(false);
                }}
                onKeyDown={handleVolumeKey}
              >
                <button
                  className="trailer-button"
                  ref={volumeButton}
                  type="button"
                  aria-label={copy.trailer.volume}
                  aria-controls="trailer-volume-panel"
                  aria-expanded={volumeOpen}
                  title={copy.trailer.volume}
                  onClick={() => setVolumeOpen((open) => !open)}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11 5 6 9H3v6h3l5 4z" />
                    {muted ? <path d="m16 9 5 6m0-6-5 6" /> : <path d="M16 9a4 4 0 0 1 0 6m2.8-8a7 7 0 0 1 0 10" />}
                  </svg>
                </button>
                <div className="volume-panel" id="trailer-volume-panel" hidden={!volumeOpen}>
                  <div className="volume-heading">
                    <label htmlFor="trailer-volume">{copy.trailer.volume}</label>
                    <output htmlFor="trailer-volume">{visibleVolume}%</output>
                  </div>
                  <input
                    id="trailer-volume"
                    type="range"
                    min={0}
                    max={100}
                    value={visibleVolume}
                    aria-valuetext={visibleVolume + "%"}
                    disabled={!volumeAdjustable}
                    onChange={changeVolume}
                  />
                  {!volumeAdjustable && <p className="volume-hint" role="status">{copy.trailer.deviceVolume}</p>}
                  <button className="mute-button" type="button" onClick={toggleSound}>{soundLabel}</button>
                </div>
              </div>
            </div>
          )}
          <PlatformLink
            destination={{ ...featuredGame.stores[0], label: copy.viewOnSteam }}
            accessibleLabel={copy.onStore("Steam", title)}
            className="feature-store"
          />
        </div>
      </div>
    </section>
  );
}
