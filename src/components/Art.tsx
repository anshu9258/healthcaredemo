import type { DemoKey } from "@/data/demos";

const brand = "rgb(var(--brand))";
const dark = "rgb(var(--brand-dark))";
const soft = "rgb(var(--brand-soft))";

/** Original flat illustrations, coloured by the page theme. */
export function Art({ kind }: { kind: DemoKey }) {
  return (
    <svg viewBox="0 0 400 340" className="w-full" aria-hidden>
      <circle cx="200" cy="170" r="160" fill="white" opacity="0.08" />
      <circle cx="200" cy="170" r="120" fill="white" opacity="0.1" />
      <ellipse cx="200" cy="305" rx="150" ry="14" fill="black" opacity="0.18" />
      {kind === "clinic" && (
        <>
          <path d="M115 300v-55c0-45 38-72 85-72s85 27 85 72v55z" fill="white" />
          <path d="M175 178l25 40 25-40z" fill={soft} />
          <circle cx="200" cy="118" r="54" fill="#f3c6a5" />
          <path d="M146 112c0-42 26-62 56-62 34 0 54 24 52 62-20-6-34-18-42-32-12 18-36 30-66 32z" fill={dark} />
          <circle cx="182" cy="122" r="4" fill={dark} />
          <circle cx="218" cy="122" r="4" fill={dark} />
          <path d="M185 142q15 12 30 0" stroke={dark} strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M165 188v42a28 28 0 0 0 56 0v-6" stroke={brand} strokeWidth="7" fill="none" strokeLinecap="round" />
          <circle cx="221" cy="216" r="11" fill={brand} />
          <path d="M245 250h18M254 241v18" stroke={brand} strokeWidth="6" strokeLinecap="round" />
        </>
      )}
      {kind === "hospital" && (
        <>
          <rect x="70" y="150" width="70" height="150" rx="6" fill={soft} />
          <rect x="260" y="150" width="70" height="150" rx="6" fill={soft} />
          <rect x="125" y="80" width="150" height="220" rx="8" fill="white" />
          <circle cx="200" cy="80" r="34" fill="#ef4444" />
          <path d="M200 62v36M182 80h36" stroke="white" strokeWidth="10" strokeLinecap="round" />
          {[135, 180, 225].map((y) =>
            [143, 184, 225].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="30" height="26" rx="4" fill={brand} opacity="0.75" />),
          )}
          {[170, 210, 250].map((y) => (
            <g key={y} fill={brand} opacity="0.55">
              <rect x="86" y={y} width="38" height="20" rx="3" />
              <rect x="276" y={y} width="38" height="20" rx="3" />
            </g>
          ))}
          <path d="M175 300v-32a25 25 0 0 1 50 0v32z" fill={dark} />
        </>
      )}
      {kind === "diagnostics" && (
        <>
          <path d="M110 80h60M120 80v75l-52 105a28 28 0 0 0 25 40h94a28 28 0 0 0 25-40l-52-105V80" fill="white" opacity="0.95" stroke="white" strokeWidth="10" strokeLinejoin="round" />
          <path d="M98 210h84l26 55a18 18 0 0 1-16 26H88a18 18 0 0 1-16-26z" fill={brand} />
          <circle cx="125" cy="245" r="12" fill="white" opacity="0.6" />
          <circle cx="155" cy="265" r="7" fill="white" opacity="0.6" />
          <circle cx="145" cy="180" r="8" fill={brand} opacity="0.6" />
          {[245, 295].map((x, i) => (
            <g key={x}>
              <rect x={x} y="95" width="34" height="200" rx="17" fill="white" />
              <rect x={x + 5} y={i ? 190 : 160} width="24" height={i ? 100 : 130} rx="12" fill={i ? "#f59e0b" : "#ef4444"} />
              <rect x={x - 4} y="82" width="42" height="24" rx="6" fill={dark} />
            </g>
          ))}
        </>
      )}
      {kind === "pharmacy" && (
        <>
          <rect x="130" y="60" width="140" height="34" rx="8" fill={dark} />
          <rect x="112" y="90" width="176" height="210" rx="26" fill="white" />
          <rect x="112" y="150" width="176" height="100" fill={soft} />
          <path d="M200 170v60M170 200h60" stroke={brand} strokeWidth="20" strokeLinecap="round" />
          <g transform="rotate(-35 80 230)">
            <rect x="52" y="190" width="46" height="100" rx="23" fill="white" />
            <path d="M52 240h46v27a23 23 0 0 1-46 0z" fill="#f59e0b" />
          </g>
          <g transform="rotate(30 330 130)">
            <rect x="310" y="90" width="40" height="86" rx="20" fill="white" />
            <path d="M310 133h40v23a20 20 0 0 1-40 0z" fill="#ef4444" />
          </g>
          <circle cx="330" cy="215" r="24" fill="white" />
          <path d="M313 215h34" stroke={brand} strokeWidth="4" />
        </>
      )}
    </svg>
  );
}
