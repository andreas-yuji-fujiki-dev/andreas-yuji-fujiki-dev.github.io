export function BlackCatSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="32"
      height="26"
      viewBox="0 0 32 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Tail curling up */}
      <path
        d="M25 22C29 22 30.5 18 29 14.5C28 12.2 26 12.5 26 14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Body */}
      <path
        d="M9 24C9 17.5 11.5 13 16 13C20.5 13 23 17.5 23 24H9Z"
        fill="currentColor"
      />
      {/* Head + Ears */}
      <path
        d="M10.5 11.5L11.5 5.5L14.8 8.5H17.2L20.5 5.5L21.5 11.5C21.5 14.2 19.2 16 16 16C12.8 16 10.5 14.2 10.5 11.5Z"
        fill="currentColor"
      />
      {/* Subtle blinking eyes */}
      <circle className="cat-eye" cx="14" cy="11.8" r="1.05" fill="#ff6b35" />
      <circle className="cat-eye" cx="18" cy="11.8" r="1.05" fill="#ff6b35" />
    </svg>
  );
}

export function ManaDotsSvg({ className = '' }: { className?: string }) {
  return (
    <span className={`mana-dots ${className}`} aria-hidden="true" title="W · U · B · R · G">
      <span style={{ background: '#e8d8a8' }} />
      <span style={{ background: '#3b82f6' }} />
      <span style={{ background: '#27272a' }} />
      <span style={{ background: '#ef4444' }} />
      <span style={{ background: '#22c55e' }} />
    </span>
  );
}

export function KonohaSwirlSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 12c0-1.6 1.3-2.8 2.8-2.8 2.1 0 3.7 1.8 3.7 3.9 0 3-2.5 5.4-5.5 5.4-3.7 0-6.5-3-6.5-6.6 0-4.4 3.5-7.9 7.9-7.9 1.6 0 3.1.4 4.3 1.2" />
      <path d="M6.5 15.5L3.5 18.5" />
    </svg>
  );
}

export function StrawHatSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="18"
      viewBox="0 0 24 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 14.5C6.5 13 17.5 13 22 14.5" />
      <path d="M6.5 13.5C6.8 8.5 9.2 5.5 12 5.5C14.8 5.5 17.2 8.5 17.5 13.5" />
      <path d="M7.2 11.4H16.8" stroke="#ef4444" strokeWidth="1.7" />
    </svg>
  );
}

export function WhaleTailSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="18"
      viewBox="0 0 24 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 17V10.5" />
      <path d="M12 10.5C11.5 6.8 8.2 4 3.5 4.8C5.2 7.5 7.8 9.8 12 10.5Z" />
      <path d="M12 10.5C12.5 6.8 15.8 4 20.5 4.8C18.8 7.5 16.2 9.8 12 10.5Z" />
      <path d="M5 17H19" strokeOpacity="0.45" />
    </svg>
  );
}

export function ServerLedsSvg({ className = '' }: { className?: string }) {
  return (
    <span className={`server-leds ${className}`} aria-hidden="true" title="Home Server Online">
      <span className="led led--1" />
      <span className="led led--2" />
      <span className="led led--3" />
    </span>
  );
}
