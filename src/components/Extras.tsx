import { ArrowRight, ChevronDown, MessageCircle } from "lucide-react";
import type { Demo } from "@/data/demos";
import { whatsappLink } from "@/lib/whatsapp";
import { Reveal, Section } from "./ui";

export function Faq({ items }: { items: Demo["faqs"] }) {
  return (
    <Section eyebrow="FAQs" title="Questions people ask us." soft>
      <div className="max-w-3xl space-y-3">
        {items.map(([q, a]) => (
          <details key={q} className="group rounded-2xl border border-line bg-white p-5 shadow-card">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-bold">
              {q}
              <ChevronDown className="shrink-0 text-brand transition group-open:rotate-180" aria-hidden />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted">{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function CtaBand({ demo }: { demo: Demo }) {
  return (
    <section className="px-5 py-16">
      <Reveal>
        <div className="mesh mx-auto max-w-6xl rounded-[2.5rem] px-8 py-14 text-center text-white shadow-2xl">
          <h2 className="mx-auto max-w-[22ch] font-display text-3xl font-extrabold sm:text-4xl">{demo.cta}</h2>
          <p className="mt-3 text-white/80">Send us a message and our desk will guide you.</p>
          <a href={whatsappLink(`Hello ${demo.name}, I have an enquiry.`)} target="_blank" rel="noopener noreferrer" className="btn mt-7 bg-white text-brand-dark shadow-xl">
            <MessageCircle size={17} aria-hidden /> Chat on WhatsApp <ArrowRight size={16} aria-hidden />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
