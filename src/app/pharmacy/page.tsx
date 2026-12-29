import type { Metadata } from "next";
import { ClipboardList, PackageCheck, Send } from "lucide-react";
import { Cards } from "@/components/Cards";
import { Catalog } from "@/components/Catalog";
import { Hero } from "@/components/Hero";
import { Shell } from "@/components/Shell";
import { Section } from "@/components/ui";
import { medicines } from "@/data/catalog";
import { demos } from "@/data/demos";

const demo = demos.pharmacy;
export const metadata: Metadata = { title: `${demo.name} | Demo` };

export default function PharmacyPage() {
  return (
    <Shell demo={demo}>
      <Hero
        kind="pharmacy"
        badge="Order on WhatsApp"
        title="Your medicines, a message away."
        text="Search, add to your order and send it on WhatsApp. We confirm availability and price before delivery."
        primary={["Start your order", "#order"]}
        secondary={["How it works", "#how"]}
        points={["Registered pharmacist at the counter", "Prescription checked for Rx medicines", "Local home delivery"]}
        stats={[["8 AM", "Opens"], ["10 PM", "Closes"], ["7", "Days a week"]]}
      />
      <Section id="order" eyebrow="Medicines & health products" title="Build your order." soft>
        <Catalog items={medicines} business={demo.name} mode="order" />
        <p className="mt-6 text-xs text-muted">Rx medicines are dispensed only against a valid prescription from a registered medical practitioner. Prices are samples.</p>
      </Section>
      <Section id="how" eyebrow="How it works" title="Three simple steps.">
        <Cards items={[
          [ClipboardList, "1. Choose", "Search and add the items you need."],
          [Send, "2. Send on WhatsApp", "Attach your prescription photo if the order needs one."],
          [PackageCheck, "3. Receive", "We confirm the bill, then deliver or keep it ready for pickup."],
        ]} />
      </Section>
    </Shell>
  );
}
