// Sample items and prices, for demo only.
export interface Item {
  id: string;
  name: string;
  category: string;
  detail: string;
  price: number;
  rx?: boolean;
}

export const tests: Item[] = [
  { id: "cbc", name: "Complete Blood Count (CBC)", category: "Blood", detail: "No fasting · Report same day", price: 300 },
  { id: "fbs", name: "Blood Sugar (Fasting)", category: "Diabetes", detail: "8 hrs fasting · Report same day", price: 80 },
  { id: "hba1c", name: "HbA1c", category: "Diabetes", detail: "No fasting · Report same day", price: 450 },
  { id: "lipid", name: "Lipid Profile", category: "Heart", detail: "10–12 hrs fasting · Report same day", price: 600 },
  { id: "tsh", name: "Thyroid Profile (T3, T4, TSH)", category: "Thyroid", detail: "No fasting · Report next day", price: 500 },
  { id: "lft", name: "Liver Function Test", category: "Blood", detail: "Fasting preferred · Report same day", price: 650 },
  { id: "kft", name: "Kidney Function Test", category: "Blood", detail: "No fasting · Report same day", price: 650 },
  { id: "vitd", name: "Vitamin D", category: "Vitamins", detail: "No fasting · Report next day", price: 1100 },
  { id: "full", name: "Full Body Checkup", category: "Packages", detail: "12 hrs fasting · Report next day", price: 1999 },
];

export const medicines: Item[] = [
  { id: "pcm", name: "Paracetamol 500 mg", category: "Pain & Fever", detail: "Strip of 10 tablets", price: 20 },
  { id: "ors", name: "ORS Powder", category: "Stomach", detail: "Pack of 4 sachets", price: 88 },
  { id: "antacid", name: "Antacid Syrup", category: "Stomach", detail: "170 ml bottle", price: 120 },
  { id: "amox", name: "Amoxicillin 500 mg", category: "Prescription", detail: "Strip of 10 capsules", price: 95, rx: true },
  { id: "met", name: "Metformin 500 mg", category: "Prescription", detail: "Strip of 15 tablets", price: 35, rx: true },
  { id: "aml", name: "Amlodipine 5 mg", category: "Prescription", detail: "Strip of 15 tablets", price: 42, rx: true },
  { id: "vitc", name: "Vitamin C Chewable", category: "Wellness", detail: "Strip of 15 tablets", price: 30 },
  { id: "san", name: "Hand Sanitiser", category: "Wellness", detail: "200 ml bottle", price: 100 },
  { id: "bp", name: "Digital BP Monitor", category: "Devices", detail: "1 unit", price: 1450 },
  { id: "thermo", name: "Digital Thermometer", category: "Devices", detail: "1 unit", price: 180 },
  { id: "band", name: "Adhesive Bandages", category: "First Aid", detail: "Box of 20", price: 45 },
  { id: "antiseptic", name: "Antiseptic Liquid", category: "First Aid", detail: "250 ml bottle", price: 135 },
];
