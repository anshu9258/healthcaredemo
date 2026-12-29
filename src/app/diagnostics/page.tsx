import type { Metadata } from "next";
import { Catalog } from "@/components/Catalog";
import { Hero } from "@/components/Hero";
import { ReportEnquiry } from "@/components/ReportEnquiry";
import { Shell } from "@/components/Shell";
import { Section } from "@/components/ui";
import { tests } from "@/data/catalog";
import { demos } from "@/data/demos";

const demo = demos.diagnostics;
export const metadata: Metadata = { title: `${demo.name} | Demo` };

export default function DiagnosticsPage() {
  return (
    <Shell demo={demo}>
      <Hero
        kind="diagnostics"
        badge="Home sample collection available"
        title="Accurate tests. Reports without the running around."
        text="See test prices up front, book a home sample collection and ask about your report on WhatsApp."
        primary={["Book a test", "#tests"]}
        secondary={["Report enquiry", "#reports"]}
        points={["Transparent price list", "Sample collection from your home", "Fasting instructions for every test"]}
        stats={[["9+", "Tests listed"], ["Same day", "Most reports"], ["7 AM", "Opens"]]}
      />
      <Section id="tests" eyebrow="Tests & packages" title="Choose tests and book a home visit." soft>
        <Catalog items={tests} business={demo.name} mode="book" />
      </Section>
      <Section id="reports" eyebrow="Lab reports" title="Waiting for a report? Ask us.">
        <ReportEnquiry business={demo.name} />
      </Section>
    </Shell>
  );
}
