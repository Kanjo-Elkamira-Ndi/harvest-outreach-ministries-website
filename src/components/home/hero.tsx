import { getActiveSlides } from "@/server/queries/slides";
import { site } from "@/content/site";
import { HeroCarousel } from "./hero-carousel";

export async function Hero() {
  const slides = await getActiveSlides();
  if (slides.length === 0) {
    // Defensive fallback so the homepage always has a hero (FR-53).
    slides.push({
      id: "fallback",
      eyebrow: `Welcome to ${site.name}`,
      headline: site.tagline,
      subtext: "A Christ-centred ministry equipping people to fulfil their God-given purpose.",
      imageDesktopUrl: "/placeholders/slide-welcome-desktop.svg",
      imageMobileUrl: "/placeholders/slide-welcome-mobile.svg",
      imageAlt: "Placeholder artwork: light through an arched window",
      imagePosition: null,
      ctaLabel: "Discover our ministry",
      ctaLink: "/about",
    });
  }
  return <HeroCarousel slides={slides} title={site.name} />;
}
