import { cn } from "@/lib/cn";

/** Panah vertikal putus-putus yang "mengalir" ke bawah. */
export function FlowArrowDown({ className, height = 18 }: { className?: string; height?: number }) {
  return (
    <svg
      aria-hidden
      width="10"
      height={height}
      viewBox={`0 0 10 ${height}`}
      className={cn("text-primary", className)}
      fill="none"
    >
      <path
        d={`M5 0 V${height - 4}`}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="3 3"
        className="animate-dash"
        style={{ animationDirection: "reverse" }}
      />
      <path d={`M1.5 ${height - 5} L5 ${height - 1} L8.5 ${height - 5}`} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Panah dua arah horizontal (integrasi ↔ sistem). */
export function FlowArrowBoth({ className }: { className?: string }) {
  return (
    <svg aria-hidden width="22" height="10" viewBox="0 0 22 10" className={cn("text-primary", className)} fill="none">
      <path d="M4 5 H18" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" className="animate-dash" />
      <path d="M4.5 1.5 L1 5 L4.5 8.5 M17.5 1.5 L21 5 L17.5 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
