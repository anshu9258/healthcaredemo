import { config } from "@/data/config";

export function whatsappLink(message: string) {
  return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(title: string, rows: [string, string][]) {
  const body = rows
    .filter(([, value]) => value.trim())
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");
  window.open(whatsappLink(`*${title}*\n${body}`), "_blank", "noopener,noreferrer");
}
