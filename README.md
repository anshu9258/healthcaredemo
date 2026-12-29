# Healthcare Website Demos

Four demo sites in one project (Next.js 15, React 19, TypeScript, Tailwind).

| Page           | For               |
| -------------- | ----------------- |
| `/`            | Demo chooser      |
| `/clinic`      | Clinics           |
| `/hospital`    | Hospitals         |
| `/diagnostics` | Diagnostic centres |
| `/pharmacy`    | Medical stores    |

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Customise for a client

- WhatsApp number, phone and city: `src/data/config.ts`
- Business names, colours, licence numbers: `src/data/demos.ts`
- Doctors: `src/data/doctors.ts`
- Tests and medicines: `src/data/catalog.ts`
- Headlines and section text: `src/app/<type>/page.tsx`

## Before a real launch

All names, prices, figures and licence numbers are samples. Replace them with the
client's verified details, and remove `robots: noindex` in `src/app/layout.tsx`.
There is no database: forms only open WhatsApp with a prepared message.
