import { ArrowRight, BadgeCheck, Check } from "lucide-react";
import type { DemoKey } from "@/data/demos";
import { Art } from "./Art";
import { Reveal } from "./ui";

interface HeroProps {
  kind: DemoKey;
  badge: string;
  title: string;
  text: string;
  primary: [string, string];
  secondary: [string, string];
  points: string[];
  stats: [string, string][];
}

export function Hero({ kind, badge, title, text, primary, secondary, points, stats }: HeroProps) {
  return (
    <>
      <section className="mesh relative overflow-hidden text-white">
        <div aria-hidden className="animate-drift absolute -left-24 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <svg aria-hidden viewBox="0 0 1000 120" preserveAspectRatio="none" className="absolute bottom-4 left-0 h-24 w-full opacity-30">
          <path pathLength={1000} className="animate-ecg" d="M0 60h300l25-35 30 75 30-95 28 55h180l22-30 28 55 25-25h332" fill="none" stroke="white" strokeWidth="2.5" />
        </svg>
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-32 pt-16 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-lime-300" />
              {badge}
            </span>
            <h1 className="mt-6 font-display text-[40px] font-extrabold leading-[1.05] sm:text-[62px]">{title}</h1>
            <p className="mt-5 max-w-[50ch] text-lg leading-relaxed text-white/80">{text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={primary[1]} className="btn bg-white text-brand-dark shadow-xl">{primary[0]} <ArrowRight size={16} aria-hidden /></a>
              <a href={secondary[1]} className="btn border border-white/40 text-white hover:bg-white/10">{secondary[0]}</a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
              {points.map((point) => (
                <li key={point} className="flex items-center gap-2"><Check size={15} className="text-lime-300" aria-hidden />{point}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15} className="relative">
            <Art kind={kind} />
            <div className="animate-float absolute left-0 top-6 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 text-ink shadow-2xl">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-white"><BadgeCheck size={20} aria-hidden /></span>
              <p className="text-xs text-muted"><b className="block font-display text-base text-ink">{stats[0]?.[0]}</b>{stats[0]?.[1]}</p>
            </div>
            <div className="animate-float absolute -bottom-4 right-0 rounded-2xl bg-white/95 px-5 py-3 text-ink shadow-2xl [animation-delay:-2.5s]">
              <p className="text-xs text-muted"><b className="block font-display text-base text-brand">{stats[2]?.[0]}</b>{stats[2]?.[1]}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-16 max-w-4xl px-5">
        <Reveal>
          <dl className="grid grid-cols-3 divide-x divide-line rounded-3xl border border-line bg-white py-6 text-center shadow-2xl shadow-brand/20">
            {stats.map(([value, label]) => (
              <div key={label} className="px-2">
                <dd className="bg-gradient-to-br from-brand to-brand-dark bg-clip-text font-display text-2xl font-extrabold text-transparent sm:text-4xl">{value}</dd>
                <dt className="mt-1 text-xs font-semibold text-muted">{label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <div aria-hidden className="mt-12 overflow-hidden border-y border-line bg-brand-soft py-4">
        <div className="animate-marquee flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {[...points, ...points].map((point, i) => (
                <span key={i} className="flex items-center gap-3 px-6 font-display text-sm font-bold text-brand-dark">
                  <span className="text-brand">✚</span>{point}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
