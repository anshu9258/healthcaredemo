import type { Metadata } from "next";
import { Ambulance, Baby, Bone, Brain, HeartPulse, Scissors } from "lucide-react";
import { Booking } from "@/components/Booking";
import { Cards } from "@/components/Cards";
import { Hero } from "@/components/Hero";
import { Shell } from "@/components/Shell";
import { Section } from "@/components/ui";
import { config } from "@/data/config";
import { demos } from "@/data/demos";
import { hospitalDoctors } from "@/data/doctors";

const demo = demos.hospital;
export const metadata: Metadata = { title: `${demo.name} | Demo` };

export default function HospitalPage() {
  return (
    <Shell demo={demo}>
      <Hero
        kind="hospital"
        badge="24×7 emergency"
        title="Advanced care, close to home."
        text="Specialist doctors, emergency support and easy OPD booking for you and your family."
        primary={["Book OPD visit", "#appointment"]}
        secondary={["View departments", "#departments"]}
        points={["24×7 emergency and ambulance desk", "ICU, operation theatre and in-house lab", "Department-wise specialist doctors"]}
        stats={[["100", "Beds"], ["6", "Departments"], ["24×7", "Emergency"]]}
      />
      <div className="bg-red-600 px-5 py-5 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-3 font-display font-bold"><Ambulance aria-hidden />Medical emergency? Call us or come straight in.</p>
          <p className="text-sm font-semibold">{config.phone ? <a href={`tel:${config.phone}`} className="underline">{config.phone}</a> : "Emergency number goes here"} · National ambulance: <a href="tel:108" className="underline">108</a></p>
        </div>
      </div>
      <Section id="departments" eyebrow="Departments" title="Specialities we offer.">
        <Cards items={[
          [HeartPulse, "Cardiology", "Heart check-ups, ECG, echo and ongoing cardiac care."],
          [Bone, "Orthopaedics", "Fractures, joint pain and replacement consultation."],
          [Baby, "Gynaecology & Paediatrics", "Pregnancy, delivery and child health."],
          [Brain, "Neurology", "Headache, stroke, seizures and nerve disorders."],
          [Scissors, "General Surgery", "Planned and emergency surgical care."],
          [Ambulance, "Emergency & ICU", "Round-the-clock trauma and critical care."],
        ]} />
      </Section>
      <Booking doctors={hospitalDoctors} business={demo.name} />
    </Shell>
  );
}
