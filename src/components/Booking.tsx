"use client";

import { useEffect, useState } from "react";
import { CalendarCheck, Clock, Search } from "lucide-react";
import type { Doctor } from "@/data/doctors";
import { openWhatsApp } from "@/lib/whatsapp";
import { Section } from "./ui";

/** Doctor list and appointment form share the selected doctor. */
export function Booking({ doctors, business }: { doctors: Doctor[]; business: string }) {
  const departments = ["All", ...new Set(doctors.map((d) => d.department))];
  const [department, setDepartment] = useState("All");
  const [query, setQuery] = useState("");
  const [doctor, setDoctor] = useState("");
  const [today, setToday] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const now = new Date();
    setToday(new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
  }, []);

  const shown = doctors.filter(
    (d) =>
      (department === "All" || d.department === department) &&
      `${d.name} ${d.department}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  function book(name: string) {
    setDoctor(name);
    setSent(false);
    document.getElementById("appointment")?.scrollIntoView();
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "");
    openWhatsApp(`Appointment request – ${business}`, [
      ["Patient", get("patient")],
      ["Mobile", get("mobile")],
      ["Doctor", doctor],
      ["Date", get("date")],
      ["Preferred slot", get("slot")],
      ["Note", get("note")],
    ]);
    setSent(true);
  }

  return (
    <>
      <Section id="doctors" eyebrow="Our doctors" title="Find the right doctor." soft>
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {departments.map((d) => (
              <button key={d} onClick={() => setDepartment(d)} aria-pressed={department === d} className={`rounded-full px-4 py-2 text-sm font-semibold ${department === d ? "bg-brand text-white" : "bg-white text-muted"}`}>
                {d}
              </button>
            ))}
          </div>
          <label className="relative lg:w-72">
            <Search size={16} className="absolute left-4 top-3.5 text-muted" aria-hidden />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search doctor" aria-label="Search doctor" className="field pl-11" />
          </label>
        </div>
        {shown.length === 0 && <p className="text-muted">No doctor matches your search.</p>}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((d) => (
            <article key={d.name} className="card relative flex flex-col overflow-hidden transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
              <span aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand to-brand-dark" />
              <div className="flex items-center gap-4">
                <span aria-hidden className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-dark font-display text-lg font-bold text-white">
                  {d.name.replace("Dr. ", "").split(" ").map((w) => w[0]).join("")}
                </span>
                <div>
                  <h3 className="font-display font-bold">{d.name}</h3>
                  <p className="text-sm font-semibold text-brand">{d.department}</p>
                  <p className="text-xs text-muted">{d.degree}</p>
                </div>
              </div>
              <p className="mt-5 flex items-center gap-2 text-sm text-muted"><Clock size={15} aria-hidden />{d.days}, {d.time}</p>
              <p className="mt-1 text-sm text-muted">Consultation fee: <b className="text-ink">₹{d.fee}</b></p>
              <button onClick={() => book(d.name)} className="btn-primary mt-5">Book appointment</button>
            </article>
          ))}
        </div>
      </Section>

      <Section id="appointment" eyebrow="Online appointment" title="Book your visit in under a minute.">
        <form onSubmit={submit} onChange={() => setSent(false)} className="card grid max-w-3xl gap-4 sm:grid-cols-2">
          <label><span className="label">Patient name</span><input name="patient" required className="field" /></label>
          <label><span className="label">Mobile number</span><input name="mobile" required inputMode="numeric" pattern="[6-9][0-9]{9}" title="10 digit mobile number" className="field" /></label>
          <label className="sm:col-span-2">
            <span className="label">Doctor</span>
            <select required value={doctor} onChange={(e) => setDoctor(e.target.value)} className="field">
              <option value="">Select a doctor</option>
              {doctors.map((d) => <option key={d.name} value={d.name}>{d.name} – {d.department}</option>)}
            </select>
          </label>
          <label><span className="label">Date</span><input name="date" type="date" required min={today} className="field" /></label>
          <label>
            <span className="label">Preferred slot</span>
            <select name="slot" className="field"><option>Morning</option><option>Afternoon</option><option>Evening</option></select>
          </label>
          <label className="sm:col-span-2"><span className="label">Problem (optional)</span><textarea name="note" rows={3} className="field" /></label>
          <div className="sm:col-span-2">
            <button type="submit" className="btn-primary w-full"><CalendarCheck size={17} aria-hidden />Send request on WhatsApp</button>
            {sent && <p role="status" className="mt-3 text-sm text-brand">WhatsApp has opened. Press send there; the appointment is confirmed only when the desk replies.</p>}
          </div>
        </form>
      </Section>
    </>
  );
}
