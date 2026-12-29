import type { LucideIcon } from "lucide-react";
import { Reveal } from "./ui";

export function Cards({ items }: { items: [LucideIcon, string, string][] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([Icon, title, text], i) => (
        <Reveal key={title} delay={i * 0.05}>
          <div className="card group relative h-full overflow-hidden transition duration-300 hover:-translate-y-2 hover:border-brand hover:shadow-2xl">
            <span aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-soft transition duration-500 group-hover:scale-[2]" />
            <span className="relative mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-dark text-white shadow-lg shadow-brand/40 transition group-hover:rotate-6"><Icon aria-hidden /></span>
            <h3 className="relative font-display text-lg font-bold">{title}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-muted">{text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
