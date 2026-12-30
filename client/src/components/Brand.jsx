export function Brand() {
  return (
    <a className="brand" href="/" aria-label="Securely home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M16 3.5 26 7v7.4c0 6.5-4.1 11.6-10 14.1-5.9-2.5-10-7.6-10-14.1V7l10-3.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="m11.5 15.8 3 3 6-6.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>securely<span className="brand-period">.</span></span>
    </a>
  );
}
