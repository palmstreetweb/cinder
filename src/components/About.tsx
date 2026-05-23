import Image from "next/image";
import { content } from "@/lib/content";

export default function About() {
  const { heading, body, ctaText, ctaHref, image } = content.about;

  return (
    <section id="about" className="py-20 lg:py-32 bg-bg px-6 relative">
      {/* Dynamic soot glow effect on background */}
      <div className="absolute right-0 top-1/4 w-96 h-96 ambient-ember-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Text Side */}
        <div className="flex flex-col justify-center">
          <span className="font-sans text-xs font-semibold tracking-[0.25em] text-accent uppercase mb-4 block">
            The Philosophy
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-ink tracking-tight mb-8">
            {heading}
          </h2>
          <p className="font-sans text-sm sm:text-base text-ink-muted leading-[1.8] mb-8 max-w-xl">
            {body}
          </p>
          <div>
            <a
              href={ctaHref}
              className="inline-block font-sans text-xs font-medium uppercase tracking-[0.2em] border border-bronze text-bronze hover:bg-bronze hover:text-bg px-10 py-4 rounded-none hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              {ctaText}
            </a>
          </div>
        </div>

        {/* Photo Side */}
        <div className="relative w-full aspect-[4/5] sm:aspect-[3/2] lg:aspect-[4/5] p-3 border border-bronze/20">
          <div className="relative w-full h-full rounded-none overflow-hidden">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover transition-transform duration-1000 hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
