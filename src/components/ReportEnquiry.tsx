"use client";

import { openWhatsApp } from "@/lib/whatsapp";

export function ReportEnquiry({ business }: { business: string }) {
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    openWhatsApp(`Lab report enquiry – ${business}`, [
      ["Patient", String(data.get("patient"))],
      ["Mobile", String(data.get("mobile"))],
      ["Bill / sample ID", String(data.get("sample"))],
      ["Query", String(data.get("query"))],
    ]);
  }

  return (
    <form onSubmit={submit} className="card grid max-w-3xl gap-4 sm:grid-cols-2">
      <label><span className="label">Patient name</span><input name="patient" required className="field" /></label>
      <label><span className="label">Registered mobile</span><input name="mobile" required inputMode="numeric" pattern="[6-9][0-9]{9}" title="10 digit mobile number" className="field" /></label>
      <label className="sm:col-span-2"><span className="label">Bill / sample ID</span><input name="sample" required className="field" /></label>
      <label className="sm:col-span-2"><span className="label">Your question</span><textarea name="query" rows={3} defaultValue="Is my report ready?" className="field" /></label>
      <button type="submit" className="btn-primary sm:col-span-2">Ask on WhatsApp</button>
      <p className="text-xs text-muted sm:col-span-2">Reports are shared only after the lab verifies the patient’s identity.</p>
    </form>
  );
}
