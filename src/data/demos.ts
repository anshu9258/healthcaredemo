export type DemoKey = "clinic" | "hospital" | "diagnostics" | "pharmacy";

export interface Demo {
  key: DemoKey;
  name: string;
  type: string;
  blurb: string;
  features: string[];
  /** RGB triples used as the page theme. */
  theme: { brand: string; dark: string; soft: string };
  nav: [string, string][];
  license: [string, string][];
  cta: string;
  faqs: [string, string][];
}

export const demos: Record<DemoKey, Demo> = {
  clinic: {
    key: "clinic",
    cta: "Feeling unwell? Book your visit today.",
    faqs: [["How do I book an appointment?","Choose a doctor, pick a date and send the request on WhatsApp. The desk confirms your slot."],["What should I bring?","Old prescriptions, reports and a list of medicines you are taking."],["Can I walk in without booking?","Yes, but booked patients are usually seen first."]],
    name: "Aarogya Family Clinic",
    type: "Clinic",
    blurb: "Appointment booking, doctor profiles and OPD timings.",
    features: ["Online appointment", "Doctor list", "OPD timings"],
    theme: { brand: "13 148 136", dark: "17 60 61", soft: "240 253 250" },
    nav: [["Services", "services"], ["Doctors", "doctors"], ["Appointment", "appointment"], ["Licence", "license"]],
    license: [["Clinic registration no.", "SAMPLE-CL-0000"], ["Medical council reg. no.", "SAMPLE-MC-0000"], ["Biomedical waste authorisation", "SAMPLE-BMW-0000"]],
  },
  hospital: {
    key: "hospital",
    cta: "Your family’s health should not wait.",
    faqs: [["Is emergency care available at night?","Yes, the emergency desk is open 24×7."],["How do I book an OPD visit?","Pick a department and doctor, then send your preferred date on WhatsApp."],["Is cashless insurance accepted?","Please ask the desk which insurers and schemes are currently supported."]],
    name: "Sanjeevani Multispeciality Hospital",
    type: "Hospital",
    blurb: "Departments, doctor finder, emergency desk and OPD booking.",
    features: ["Department-wise doctors", "OPD booking", "Emergency desk"],
    theme: { brand: "37 99 235", dark: "23 37 84", soft: "239 246 255" },
    nav: [["Departments", "departments"], ["Doctors", "doctors"], ["Appointment", "appointment"], ["Licence", "license"]],
    license: [["Hospital registration no.", "SAMPLE-HS-0000"], ["Fire safety NOC", "SAMPLE-FIRE-0000"], ["Biomedical waste authorisation", "SAMPLE-BMW-0000"], ["NABH accreditation", "Add only if held"]],
  },
  diagnostics: {
    key: "diagnostics",
    cta: "Book your test from the comfort of home.",
    faqs: [["Do I need to fast before a test?","It depends on the test. Each test card shows its fasting instruction."],["How will I get my report?","Collect it from the centre, or ask for a copy after identity verification."],["Is home collection available?","Yes, choose your tests and send your address on WhatsApp."]],
    name: "Nidaan Diagnostic Centre",
    type: "Diagnostic Centre",
    blurb: "Test price list, home sample collection and report enquiry.",
    features: ["Test search and prices", "Home sample collection", "Lab report enquiry"],
    theme: { brand: "124 58 237", dark: "46 16 101", soft: "245 243 255" },
    nav: [["Tests", "tests"], ["Reports", "reports"], ["Licence", "license"]],
    license: [["Lab registration no.", "SAMPLE-LAB-0000"], ["PC-PNDT registration (if imaging)", "SAMPLE-PNDT-0000"], ["NABL accreditation", "Add only if held"]],
  },
  pharmacy: {
    key: "pharmacy",
    cta: "Need medicines? Order without stepping out.",
    faqs: [["Do I need a prescription?","Yes, for every medicine marked Rx."],["When is payment made?","After the store confirms availability and the final bill."],["Do you deliver?","Local delivery is available. Ask the store about your area."]],
    name: "Jeevan Medical Store",
    type: "Pharmacy",
    blurb: "Medicine search, cart and ordering on WhatsApp.",
    features: ["Medicine search", "WhatsApp ordering", "Drug licence display"],
    theme: { brand: "22 163 74", dark: "5 46 22", soft: "240 253 244" },
    nav: [["Order medicines", "order"], ["How it works", "how"], ["Licence", "license"]],
    license: [["Retail drug licence (Form 20)", "SAMPLE-DL20-0000"], ["Retail drug licence (Form 21)", "SAMPLE-DL21-0000"], ["Registered pharmacist no.", "SAMPLE-PH-0000"], ["GSTIN", "SAMPLE-GSTIN"]],
  },
};
