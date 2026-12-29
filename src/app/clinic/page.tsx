import type { Metadata } from "next";
import { Activity, Baby, Smile, Stethoscope, Syringe, HeartPulse } from "lucide-react";
import { Booking } from "@/components/Booking";
import { Cards } from "@/components/Cards";
import { Hero } from "@/components/Hero";
import { Shell } from "@/components/Shell";
import { Section } from "@/components/ui";
import { demos } from "@/data/demos";
import { clinicDoctors } from "@/data/doctors";

const demo = demos.clinic;
export const metadata: Metadata = { title: `${demo.name} | Demo` };

export default function ClinicPage() {
  return (
    <Shell demo={demo}>
      <Hero
        kind="clinic"
        badge="OPD open · Mon to Sat"
        title="Caring doctors for your whole family."
        text="Book a visit online, check doctor timings and skip the long wait at the counter."
        primary={["Book appointment", "#appointment"]}
        secondary={["Meet our doctors", "#doctors"]}
        points={["Online appointment requests", "Child, dental and general care", "Clear consultation fees"]}
        stats={[["3", "Doctors"], ["6", "Days a week"], ["1 min", "To book"]]}
      />
      <Section id="services" eyebrow="Services" title="Everyday care under one roof.">
        <Cards items={[
          [Stethoscope, "General consultation", "Fever, infections, blood pressure, sugar and routine check-ups."],
          [Baby, "Child care", "Growth monitoring and treatment for common childhood illness."],
          [Syringe, "Vaccination", "Vaccines for children and adults as per schedule."],
          [Smile, "Dental care", "Cleaning, fillings, root canal and tooth pain."],
          [Activity, "Health monitoring", "Follow-up plans for diabetes and blood pressure."],
          [HeartPulse, "Basic ECG", "Quick heart screening when the doctor advises it."],
        ]} />
      </Section>
      <Booking doctors={clinicDoctors} business={demo.name} />
    </Shell>
  );
}
