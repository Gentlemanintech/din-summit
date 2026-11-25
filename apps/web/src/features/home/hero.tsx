import { getSiteContent } from "@/sanity/content";
import { HeroCarousel } from "./hero-carousel";
export async function Hero() {
  const content = await getSiteContent();
  return <HeroCarousel {...content.heroMedia} slides={content.heroSlides} />;
}
