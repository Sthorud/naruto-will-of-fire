type CrestProps = { className?: string };

const base = "h-full w-full";

export function CrestKonoha({ className = base }: CrestProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M32 5c14.9 0 27 12.1 27 27S46.9 59 32 59 5 46.9 5 32c0-11.6 7.6-21.5 18.6-24.4C32.8 5 42 10.8 44.6 19.8c2.3 7.7-2.1 15.6-9.8 17.8-6.4 1.9-13.1-1.9-14.8-8.3-1.5-5.3 2-10.7 7.4-12.1 4-.9 8.2.9 10 4.7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CrestSuna({ className = base }: CrestProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <circle cx="32" cy="32" r="25" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M14 32c6-7 12-7 18 0s12 7 18 0M18 40c5-5 10-5 15 0s10 5 15 0"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="32" cy="20" r="2.6" fill="currentColor" />
    </svg>
  );
}

export function CrestKiri({ className = base }: CrestProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <circle cx="32" cy="32" r="25" stroke="currentColor" strokeWidth="2.2" />
      {[18, 26, 34, 42].map((x) => (
        <path
          key={x}
          d={`M${x} 18c3 4 3 24 0 28M${x + 2} 18c3 4 3 24 0 28`}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

export function CrestKumo({ className = base }: CrestProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M18 43h29c6 0 9-4 9-9s-4-8-9-8c-1-8-7-13-15-13-8 0-14 5-15 12-5 1-8 4-8 9s4 9 9 9Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="m33 32-4 8h6l-3 8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function CrestIwa({ className = base }: CrestProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <circle cx="32" cy="32" r="25" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M13 45 27 21l7 12 5-8 12 20H13Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="m24 45 5-9 5 9" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export const crests = {
  konoha: CrestKonoha,
  suna: CrestSuna,
  kiri: CrestKiri,
  kumo: CrestKumo,
  iwa: CrestIwa,
};
