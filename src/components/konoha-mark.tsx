import { cn } from "@/lib/utils";

export function KonohaMark({
  className,
  strokeWidth = 7,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={cn("h-6 w-6", className)}
    >
      <path
        d="M50 7c23.7 0 43 19.3 43 43S73.7 93 50 93 7 73.7 7 50c0-18.4 12-34 29.4-38.6C50.8 7.2 65.4 16.5 69.6 30.8c3.6 12.2-3.4 24.7-15.6 28.2-10.1 2.9-20.7-3-23.4-13.1-2.3-8.4 3.2-17 11.7-19.1 6.4-1.6 13 1.4 15.9 7.4"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HanKaku({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={cn("h-6 w-6", className)}
    >
      <path d="M17 7h66M17 93h66M7 17v66M93 17v66" stroke="currentColor" strokeWidth="5" />
      <path d="M32 50h36" stroke="currentColor" strokeWidth="5" />
      <circle cx="50" cy="50" r="9" stroke="currentColor" strokeWidth="4" />
    </svg>
  );
}
