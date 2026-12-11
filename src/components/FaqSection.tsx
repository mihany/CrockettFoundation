import type { Faq } from "@/content/types";
import { Section } from "./Section";

interface FaqSectionProps {
  faqs: Faq[];
  tone?: "white" | "cream";
}

// Native <details>: collapsible without client JavaScript, and the answers are
// still in the static HTML for crawlers.
export function FaqSection({ faqs, tone }: FaqSectionProps) {
  return (
    <Section tone={tone} rule>
      <h2 className="font-display text-2xl text-gold-deep">Frequently asked questions</h2>
      <div className="mt-6 max-w-[72ch] border-b border-ink/10">
        {faqs.map((faq) => (
          <details key={faq.question} className="group border-t border-ink/10">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
              <h3 className="font-medium text-ink">{faq.question}</h3>
              <span aria-hidden="true" className="text-gold-primary group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="pb-5 text-ink">{faq.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
