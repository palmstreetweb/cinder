import Image from "next/image";
import { content } from "@/lib/content";

export default function Hero() {
  const { kicker, headline, ctaText, ctaHref, image } = content.hero;

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Scrim */}
      <div className="absolute inset-0 z-0">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          className="object-cover object-center scale-105 transition-transform duration-10000 ease-out"
          sizes="100vw"
        />
        {/* Deep dark soot scrim and ambient red/orange radial glow */}
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="absolute inset-0 ambient-ember-glow z-12 animate-glow" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg via-bg/40 to-transparent z-15" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center text-white">
        <span className="font-sans text-xs sm:text-sm font-medium uppercase tracking-[0.2em] bg-bg/85 border border-bronze/40 text-bronze px-5 py-2 rounded-none inline-block mb-6 animate-fade-in">
          {kicker}
        </span>
        <h1 className="font-serif text-[clamp(2.5rem,6vw,5rem)] font-light leading-[1.12] tracking-tight mb-8 text-ink animate-fade-in delay-100 max-w-3xl mx-auto">
          {headline}
        </h1>
        <div className="animate-fade-in delay-200">
          <a
            href={ctaHref}
            className="inline-block font-sans text-xs sm:text-sm font-medium uppercase tracking-[0.2em] bg-accent text-on-accent hover:bg-accent-hover px-10 py-5 rounded-none border border-accent/20 hover:border-accent shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
          >
            {ctaText}
          </a>
        </div>
      </div>
    </section>
  );
}
