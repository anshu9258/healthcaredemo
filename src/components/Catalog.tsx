"use client";

import { useState } from "react";
import { Minus, Plus, Search, ShoppingBag } from "lucide-react";
import type { Item } from "@/data/catalog";
import { openWhatsApp } from "@/lib/whatsapp";

interface CatalogProps {
  items: Item[];
  business: string;
  /** "order" allows quantities (pharmacy); "book" picks each item once (lab tests). */
  mode: "order" | "book";
}

export function Catalog({ items, business, mode }: CatalogProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState<Record<string, number>>({});

  const categories = ["All", ...new Set(items.map((i) => i.category))];
  const shown = items.filter(
    (i) => (category === "All" || i.category === category) && i.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const picked = items.filter((i) => cart[i.id]);
  const total = picked.reduce((sum, i) => sum + i.price * (cart[i.id] ?? 0), 0);
  const needsRx = picked.some((i) => i.rx);

  const change = (id: string, by: number) =>
    setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + by) }));

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    openWhatsApp(mode === "order" ? `Medicine order – ${business}` : `Home sample collection – ${business}`, [
      ["Name", String(data.get("name"))],
      ["Mobile", String(data.get("mobile"))],
      ["Address", String(data.get("address"))],
      [mode === "order" ? "Items" : "Tests", "\n" + picked.map((i) => `• ${i.name}${mode === "order" ? ` x ${cart[i.id]}` : ""} – ₹${i.price * (cart[i.id] ?? 0)}`).join("\n")],
      ["Estimated total", `₹${total}`],
      ["Prescription", needsRx ? "I will attach a photo of it in this chat" : ""],
    ]);
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px]">
      <div>
        <label className="relative mb-4 block">
          <Search size={16} className="absolute left-4 top-3.5 text-muted" aria-hidden />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={mode === "order" ? "Search medicines" : "Search tests"} aria-label="Search" className="field pl-11" />
        </label>
        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} onClick={() => setCategory(c)} aria-pressed={category === c} className={`rounded-full px-4 py-2 text-sm font-semibold ${category === c ? "bg-brand text-white" : "bg-white text-muted"}`}>
              {c}
            </button>
          ))}
        </div>
        {shown.length === 0 && <p className="text-muted">Nothing found. Ask us on WhatsApp.</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          {shown.map((item) => {
            const qty = cart[item.id] ?? 0;
            return (
              <article key={item.id} className={`card flex flex-col !p-5 transition duration-300 hover:-translate-y-1 hover:border-brand ${qty ? "!border-brand ring-4 ring-brand/15" : ""}`}>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display font-bold">{item.name}</h3>
                  {item.rx && <span className="rounded-md bg-red-50 px-2 py-0.5 text-xs font-bold text-red-700">Rx</span>}
                </div>
                <p className="mt-1 text-xs text-muted">{item.detail}</p>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <span className="font-display text-lg font-bold">₹{item.price}</span>
                  {qty === 0 ? (
                    <button onClick={() => change(item.id, 1)} className="btn-ghost !px-4 !py-2">Add</button>
                  ) : mode === "book" ? (
                    <button onClick={() => change(item.id, -1)} className="btn-primary !px-4 !py-2">Remove</button>
                  ) : (
                    <span className="flex items-center gap-3">
                      <button onClick={() => change(item.id, -1)} aria-label={`Less ${item.name}`} className="grid h-8 w-8 place-items-center rounded-full border border-line"><Minus size={14} /></button>
                      <b>{qty}</b>
                      <button onClick={() => change(item.id, 1)} aria-label={`More ${item.name}`} className="grid h-8 w-8 place-items-center rounded-full bg-brand text-white"><Plus size={14} /></button>
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <form onSubmit={submit} className="card space-y-3 lg:sticky lg:top-24">
        <h3 className="flex items-center gap-2 font-display text-lg font-bold">
          <ShoppingBag size={19} className="text-brand" aria-hidden />
          {mode === "order" ? "Your order" : "Your tests"}
        </h3>
        {picked.length === 0 ? (
          <p className="text-sm text-muted">Add items to see them here.</p>
        ) : (
          <ul className="space-y-2 text-sm">
            {picked.map((i) => (
              <li key={i.id} className="flex justify-between gap-3">
                <span>{i.name}{mode === "order" && ` × ${cart[i.id]}`}</span>
                <span>₹{i.price * (cart[i.id] ?? 0)}</span>
              </li>
            ))}
          </ul>
        )}
        <p className="flex justify-between border-t border-line pt-3 font-bold"><span>Estimated total</span><span>₹{total}</span></p>
        <input name="name" required placeholder="Your name" aria-label="Your name" className="field" />
        <input name="mobile" required inputMode="numeric" pattern="[6-9][0-9]{9}" title="10 digit mobile number" placeholder="Mobile number" aria-label="Mobile number" className="field" />
        <textarea name="address" required rows={2} placeholder="Address" aria-label="Address" className="field" />
        {needsRx && (
          <label className="flex gap-2 text-xs text-muted">
            <input type="checkbox" required className="mt-0.5" />
            I have a valid prescription and will share its photo on WhatsApp.
          </label>
        )}
        <button type="submit" disabled={picked.length === 0} className="btn-primary w-full">
          {mode === "order" ? "Order on WhatsApp" : "Book on WhatsApp"}
        </button>
      </form>
    </div>
  );
}
