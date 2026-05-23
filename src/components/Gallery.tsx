import Image from "next/image";
import { content } from "@/lib/content";

export default function Gallery() {
  const { heading, items } = content.gallery;

  return (
    <section id="menu" className="py-20 lg:py-32 bg-bg-section px-6 relative overflow-hidden">
      {/* Decorative soot/glow backdrop */}
      <div className="absolute left-1/4 bottom-0 w-80 h-80 ambient-ember-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="font-sans text-xs font-semibold tracking-[0.25em] text-accent uppercase mb-4 block">
            The Experience
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-ink tracking-tight">
            {heading}
          </h2>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col bg-bg/40 border border-bronze/10 rounded-none overflow-hidden hover:border-bronze/45 hover:bg-bg/80 transition-all duration-500 group p-4"
            >
              {/* Image Container with Inner Border */}
              <div className="relative w-full aspect-[4/3] overflow-hidden border border-bronze/5">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              {/* Card content */}
              <div className="flex-1 pt-6 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl font-normal text-ink mb-3 group-hover:text-accent transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-ink-muted leading-[1.7] mb-6">
                    {item.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-bronze/15">
                  <a
                    href={item.link}
                    className="inline-flex items-center text-xs font-medium uppercase tracking-[0.2em] text-bronze hover:text-accent transition-colors duration-300"
                  >
                    Explore
                    <svg
                      className="ml-2 w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
