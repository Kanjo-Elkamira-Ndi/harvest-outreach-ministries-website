import { getActiveSlides } from "@/server/queries/slides";
import { site } from "@/content/site";
import { HeroCarousel } from "./hero-carousel";

export async function Hero() {
  const slides = await getActiveSlides();
  if (slides.length === 0) {
    // Defensive fallback so the homepage always has a hero (FR-53).
    slides.push({
      id: "fallback",
      eyebrow: `${site.city}, ${site.country}`,
      headline: `Welcome to ${site.localName}`,
      subtext: "Get to know the ministry and its Founders.",
      imageDesktopUrl: "/placeholders/slide-welcome-desktop.svg",
      imageMobileUrl: "/placeholders/slide-welcome-mobile.svg",
      imageAlt: "Placeholder artwork: light through an arched window",
      imagePosition: null,
      ctaLabel: "About us",
      ctaLink: "/about",
    });
  }
  return <HeroCarousel slides={slides} title={site.localName} />;
}
