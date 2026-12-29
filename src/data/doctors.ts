// Fictional sample doctors, for demo only.
export interface Doctor {
  name: string;
  department: string;
  degree: string;
  days: string;
  time: string;
  fee: number;
}

export const clinicDoctors: Doctor[] = [
  { name: "Dr. A. Sharma", department: "General Physician", degree: "MBBS, MD", days: "Mon – Sat", time: "10 AM – 2 PM", fee: 300 },
  { name: "Dr. N. Verma", department: "Paediatrics", degree: "MBBS, DCH", days: "Mon – Sat", time: "5 PM – 8 PM", fee: 350 },
  { name: "Dr. R. Khan", department: "Dentistry", degree: "BDS", days: "Tue, Thu, Sat", time: "11 AM – 4 PM", fee: 250 },
];

export const hospitalDoctors: Doctor[] = [
  { name: "Dr. S. Mishra", department: "Cardiology", degree: "MD, DM", days: "Mon, Wed, Fri", time: "11 AM – 2 PM", fee: 700 },
  { name: "Dr. P. Singh", department: "Orthopaedics", degree: "MS Ortho", days: "Mon – Sat", time: "10 AM – 1 PM", fee: 500 },
  { name: "Dr. M. Gupta", department: "Gynaecology", degree: "MS, DGO", days: "Mon – Sat", time: "12 PM – 4 PM", fee: 500 },
  { name: "Dr. K. Yadav", department: "Neurology", degree: "MD, DM", days: "Tue, Thu", time: "2 PM – 5 PM", fee: 800 },
  { name: "Dr. F. Ansari", department: "Paediatrics", degree: "MD Paediatrics", days: "Mon – Sat", time: "9 AM – 12 PM", fee: 400 },
  { name: "Dr. V. Pandey", department: "General Surgery", degree: "MS", days: "Mon – Fri", time: "3 PM – 6 PM", fee: 500 },
];
