export function NeuroLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width={compact ? 24 : 28}
        height={compact ? 24 : 28}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="neuroGoldStroke" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F3E0B0" />
            <stop offset="52%" stopColor="#D6B46A" />
            <stop offset="100%" stopColor="#9E7D3B" />
          </linearGradient>
        </defs>
        <rect
          x="2.5"
          y="2.5"
          width="27"
          height="27"
          rx="7"
          fill="#0B0B0D"
          stroke="url(#neuroGoldStroke)"
          strokeWidth="1.25"
        />
        <path
          d="M10.5 22V10L21.5 22V10"
          stroke="url(#neuroGoldStroke)"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="10.5" cy="10" r="1.6" fill="#F3E0B0" />
        <circle cx="21.5" cy="22" r="1.6" fill="#D6B46A" />
      </svg>
      <span className="font-display text-[17px] font-semibold tracking-[-0.02em] text-[#F5F4F0]">
        NEURO <span className="text-[#D6B46A] font-medium">Code</span>
      </span>
    </span>
  );
}
