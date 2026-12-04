export function Caret() {
  return (
    <svg className="caret" viewBox="0 0 12 8" aria-hidden="true">
      <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function ChevronLeft() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14.5 5.5 8 12l6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function Globe() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 12h16M12 4c2.4 2.4 3.2 5.2 3.2 8s-.8 5.6-3.2 8c-2.4-2.4-3.2-5.2-3.2-8S9.6 6.4 12 4z" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5 9.2 17 19 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ServiceIcon({ name }) {
  const common = { viewBox: "0 0 72 72", "aria-hidden": true, className: "svc-icon" };
  if (name === "cough") {
    return (
      <svg {...common}>
        <path d="M16 40c2-14 12-24 22-22 7 1 11 7 10 13 4 1 8 5 8 11 0 8-7 13-16 13H28c-8 0-14-5-14-12 0-2 2-3 2-3z" fill="none" stroke="#222" strokeWidth="2.2" />
        <path d="M48 24c6 1 9 0 12-3M50 31c6 1 10 0 13-2M49 38c5 2 8 1 11-1" fill="none" stroke="#ff0000" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "sprain") {
    return (
      <svg {...common}>
        <path d="M22 18c8 2 12 10 12 18v8c8 2 16 8 18 16H28c-6-6-10-8-16-8 2-8 4-16 10-34z" fill="none" stroke="#222" strokeWidth="2.2" />
        <path d="M30 34h16M28 40h18M31 46h12" stroke="#ff0000" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M24 28c6 4 8 8 8 12" fill="none" stroke="#222" strokeWidth="2" />
      </svg>
    );
  }
  if (name === "xray") {
    return (
      <svg {...common}>
        <rect x="16" y="14" width="40" height="32" rx="3" fill="none" stroke="#222" strokeWidth="2.2" />
        <path d="M22 30h8l3-6 4 12 3-6h8" fill="none" stroke="#ff0000" strokeWidth="2" />
        <path d="M28 52h16M36 46v10" stroke="#222" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "back") {
    return (
      <svg {...common}>
        <path d="M36 10v8M36 22v6M36 36v6M36 50v8" stroke="#222" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M28 16h16M26 28h20M26 42h20M30 56h12" stroke="#222" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M48 24l4 4-4 4M50 38l4 4-4 4" fill="none" stroke="#ff0000" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "sports") {
    return (
      <svg {...common}>
        <path d="M14 40h12l4-8h12l4 8h12" fill="none" stroke="#222" strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="22" y="36" width="8" height="10" rx="1" fill="none" stroke="#222" strokeWidth="2" />
        <rect x="42" y="36" width="8" height="10" rx="1" fill="none" stroke="#222" strokeWidth="2" />
        <path d="M36 18c4 4 4 8 0 12-4-4-4-8 0-12z" fill="#ff0000" />
        <path d="M30 22h4M40 26h-4" stroke="#ff0000" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "family") {
    return (
      <svg {...common}>
        <circle cx="28" cy="24" r="6" fill="none" stroke="#222" strokeWidth="2" />
        <circle cx="46" cy="22" r="5" fill="none" stroke="#222" strokeWidth="2" />
        <path d="M16 50c2-10 6-14 12-14s10 4 12 14M36 50c1-8 4-12 9-12 5 0 8 4 10 12" fill="none" stroke="#222" strokeWidth="2" />
        <path d="M22 16c2 2 2 4 0 6M50 14c2 2 2 3 0 5" fill="none" stroke="#ff0000" strokeWidth="1.8" />
      </svg>
    );
  }
  if (name === "bone") {
    return (
      <svg {...common}>
        <path d="M22 28c-6 0-10 6-6 12 2 2 2 4 0 6-4 6 2 12 8 10 2-2 5-2 8 0l16 8c6 4 14-2 10-8-2-2-2-5 0-8 6-4 4-12-2-14-2 2-5 2-8 0L24 26c-2-2-4-2-2 2z" fill="none" stroke="#222" strokeWidth="2.2" />
        <path d="M34 34l8 8" stroke="#ff0000" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M24 44c2-16 8-24 16-26 6 8 10 16 12 26" fill="none" stroke="#222" strokeWidth="2.2" />
      <path d="M20 46c8 8 24 10 34 2" fill="none" stroke="#222" strokeWidth="2.2" />
      <path d="M40 14v16M34 20h12" stroke="#ff0000" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function PhoneMark() {
  return (
    <svg className="phone-mark" viewBox="0 0 72 72" aria-hidden="true">
      <circle cx="36" cy="36" r="32" fill="#f3f4f6" />
      <rect x="26" y="16" width="20" height="36" rx="3" fill="none" stroke="#222" strokeWidth="2" />
      <path d="M30 20h12M33 46h6" stroke="#222" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="44" cy="24" r="7" fill="#c4180b" />
      <path d="M41 24.2 43.2 26.4 47.2 22" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function MicIcon({ off }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="9" y="3" width="6" height="11" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M6 11a6 6 0 0 0 12 0M12 17v4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      {off && <path d="M5 5l14 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />}
    </svg>
  );
}

export function CamIcon({ off }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="7" width="12" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M15 11.5 21 8v8l-6-3.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      {off && <path d="M4 4l16 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />}
    </svg>
  );
}

export function EndIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 15c2.5-3 11.5-3 14 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M7 15.5 4.5 13M17 15.5 19.5 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
