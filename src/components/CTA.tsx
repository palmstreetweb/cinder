import Image from "next/image";
import { content } from "@/lib/content";

export default function CTA() {
  const { heading, body, ctaText, ctaHref, backgroundImage } = content.cta;

  return (
    <section id="reserve" className="relative py-28 lg:py-36 overflow-hidden">
      {/* Background Image with Scrim */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage.src}
          alt={backgroundImage.alt}
          fill
          className="object-cover object-center scale-105"
          sizes="100vw"
        />
        {/* Soot and glowing ember overlay scrim */}
        <div className="absolute inset-0 bg-black/65 z-10" />
        <div className="absolute inset-0 ambient-ember-glow z-12 opacity-80" />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center text-white">
        <span className="font-sans text-xs font-semibold tracking-[0.25em] text-accent uppercase mb-4 block">
          Reservations
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-white tracking-tight mb-6">
          {heading}
        </h2>
        <p className="font-sans text-sm sm:text-base text-white/70 max-w-xl mx-auto leading-[1.8] mb-10">
          {body}
        </p>
        <div>
          <a
            href={ctaHref}
            className="inline-block font-sans text-xs sm:text-sm font-medium uppercase tracking-[0.2em] bg-accent text-on-accent hover:bg-accent-hover px-12 py-5 rounded-none border border-accent/20 hover:border-accent shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
          >
            {ctaText}
          </a>
        </div>
      </div>
    </section>
  );
}
