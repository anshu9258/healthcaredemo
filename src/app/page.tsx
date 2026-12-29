import Link from "next/link";
import { ArrowRight, Building2, Check, FlaskConical, Pill, Stethoscope } from "lucide-react";
import { Art } from "@/components/Art";
import { Reveal } from "@/components/ui";
import { demos, type DemoKey } from "@/data/demos";

const icons = { clinic: Stethoscope, hospital: Building2, diagnostics: FlaskConical, pharmacy: Pill };

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070d1f] px-5 py-16 text-white">
      <div aria-hidden className="animate-drift absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-teal-500/30 blur-3xl" />
      <div aria-hidden className="animate-drift absolute -right-32 top-40 h-[28rem] w-[28rem] rounded-full bg-violet-600/30 blur-3xl [animation-delay:-6s]" />
      <div className="relative mx-auto max-w-5xl">
        <Reveal className="text-center">
          <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold">Healthcare website demos</span>
          <h1 className="mx-auto mt-6 max-w-[18ch] font-display text-[40px] font-extrabold leading-[1.08] sm:text-[64px]">
            A website built for{" "}
            <span className="bg-gradient-to-r from-teal-300 via-sky-300 to-violet-300 bg-clip-text text-transparent">how your practice works.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[52ch] text-lg text-white/70">Choose your business type to see its demo.</p>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {(Object.keys(demos) as DemoKey[]).map((key, i) => {
            const demo = demos[key];
            const Icon = icons[key];
            const theme = { "--brand": demo.theme.brand, "--brand-dark": demo.theme.dark, "--brand-soft": demo.theme.soft } as React.CSSProperties;
            return (
              <Reveal key={key} delay={i * 0.08}>
                <Link href={`/${key}`} style={theme} className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/15 bg-white text-ink shadow-2xl transition duration-300 hover:-translate-y-2 hover:shadow-brand/40">
                  <div className="mesh relative px-16 pt-4">
                    <div className="transition duration-500 group-hover:scale-110"><Art kind={key} /></div>
                    <span className="absolute left-5 top-5 grid h-12 w-12 place-items-center rounded-2xl bg-white text-brand shadow-lg"><Icon aria-hidden /></span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h2 className="font-display text-2xl font-extrabold">{demo.type}</h2>
                    <p className="mt-2 text-muted">{demo.blurb}</p>
                    <ul className="mt-4 space-y-2">
                      {demo.features.map((f) => <li key={f} className="flex items-center gap-2 text-sm font-medium"><Check size={15} className="text-brand" aria-hidden />{f}</li>)}
                    </ul>
                    <span className="btn-primary mt-6">View demo <ArrowRight size={16} className="transition group-hover:translate-x-1" aria-hidden /></span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </main>
  );
}
