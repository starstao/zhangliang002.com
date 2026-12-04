import Image from "next/image";
import { FeaturedHero } from "@/components/FeaturedHero";
import { PlatformLink } from "@/components/PlatformLink";
import { games } from "@/data/site";
import { siteCopy } from "@/data/site-copy";
import type { Locale } from "@/lib/locale";

export function HomePage({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale];
  return (
    <main>
      <FeaturedHero locale={locale} />

      <section className="games" id="games" aria-labelledby="games-title">
        <div className="site-width">
          <h2 id="games-title" className="section-title">{copy.games}</h2>
          <ul className="game-grid">
            {games.map((game) => (
              <li className="game-card" key={game.title.en}>
                <Image
                  className="game-cover"
                  {...game.cover}
                  alt=""
                  sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
                />
                <div className="game-info">
                  <h3>{game.title[locale]}</h3>
                  <p>{game.description[locale]}</p>
                  <div className="game-stores">
                    {game.stores.map((destination) => (
                      <PlatformLink
                        key={destination.platform}
                        destination={destination}
                        accessibleLabel={copy.onStore(destination.label, game.title[locale])}
                        className="game-store"
                      />
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
