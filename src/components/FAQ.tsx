import { content } from "@/lib/content";

export default function FAQ() {
  const { heading, items } = content.faq;

  return (
    <section id="details" className="py-20 lg:py-32 bg-bg px-6 relative">
      <div className="absolute right-10 bottom-1/4 w-80 h-80 ambient-ember-glow pointer-events-none" />

      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-sans text-xs font-semibold tracking-[0.25em] text-accent uppercase mb-4 block">
            Information
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-ink tracking-tight">
            {heading}
          </h2>
        </div>

        {/* Details/Summary Accordion */}
        <div className="flex flex-col border-t border-bronze/15">
          {items.map((item, idx) => (
            <details
              key={idx}
              className="group border-b border-bronze/15 py-6 cursor-pointer select-none"
            >
              <summary className="font-serif font-normal text-base sm:text-lg text-ink list-none flex items-center justify-between outline-none hover:text-accent transition-colors duration-200">
                <span>{item.question}</span>
                {/* Visual plus/minus indicator */}
                <svg
                  className="w-4 h-4 stroke-accent fill-none transition-transform duration-300 group-open:rotate-45"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    d="M12 5v14M5 12h14"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </summary>
              <div className="mt-4 font-sans text-xs sm:text-sm text-ink-muted leading-[1.8] pl-2 cursor-text select-text">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
