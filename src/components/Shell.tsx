"use client";

import Link from "next/link";
import { useState } from "react";
import { HeartPulse, Menu, MessageCircle, Phone, ShieldCheck, X } from "lucide-react";
import { config } from "@/data/config";
import type { Demo } from "@/data/demos";
import { whatsappLink } from "@/lib/whatsapp";
import { CtaBand, Faq } from "./Extras";
import { Section } from "./ui";

export function Shell({ demo, children }: { demo: Demo; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const theme = {
    "--brand": demo.theme.brand,
    "--brand-dark": demo.theme.dark,
    "--brand-soft": demo.theme.soft,
  } as React.CSSProperties;

  const links = demo.nav.map(([label, id]) => (
    <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="text-sm font-medium text-muted hover:text-brand">
      {label}
    </a>
  ));

  return (
    <div style={theme}>
      <div className="bg-brand-dark px-4 py-2 text-center text-xs text-white">
        Demo website with sample data ·{" "}
        <Link href="/" className="font-semibold underline">See all demos</Link>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
          <a href="#top" className="flex items-center gap-2.5 font-display font-bold">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand text-white"><HeartPulse size={20} aria-hidden /></span>
            <span className="text-[15px] leading-tight">{demo.name}</span>
          </a>
          <nav className="hidden items-center gap-7 md:flex">{links}</nav>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && <nav className="flex flex-col gap-4 border-t border-line px-5 py-4 md:hidden">{links}</nav>}
      </header>

      <main id="top">
        {children}

        <Faq items={demo.faqs} />

        <Section id="license" eyebrow="Licence & compliance" title="Our registrations, open for you to check.">
          <dl className="grid gap-4 sm:grid-cols-2">
            {demo.license.map(([label, value]) => (
              <div key={label} className="card flex items-start gap-4">
                <ShieldCheck className="shrink-0 text-brand" aria-hidden />
                <div>
                  <dt className="text-xs font-semibold text-muted">{label}</dt>
                  <dd className="mt-1 font-display font-bold">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-xs text-muted">Sample values. Replace them with the business’s real certificates before going live.</p>
        </Section>

        <CtaBand demo={demo} />
      </main>

      <footer className="bg-brand-dark px-5 pb-24 pt-12 text-center text-sm text-white/70">
        <p className="font-display text-lg font-bold text-white">{demo.name}</p>
        <p className="mt-2">{config.city}, Uttar Pradesh</p>
        <p className="mt-6 text-xs">Demo website. All names, prices and numbers are samples.</p>
      </footer>

      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
        {config.phone && (
          <a href={`tel:${config.phone}`} aria-label="Call us" className="grid h-14 w-14 place-items-center rounded-full bg-brand text-white shadow-card">
            <Phone aria-hidden />
          </a>
        )}
        <a href={whatsappLink(`Hello ${demo.name}, I have an enquiry.`)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-card">
          <MessageCircle aria-hidden />
        </a>
      </div>
    </div>
  );
}
