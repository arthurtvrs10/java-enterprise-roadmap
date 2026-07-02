export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <div
      className={`${className} relative grid place-items-center rounded-xl border border-white/10 bg-white/[0.03] shadow-glow`}
      aria-label="Tavares Devv brand mark"
    >
      <svg viewBox="0 0 64 64" className="h-[72%] w-[72%]" role="img">
        <defs>
          <linearGradient id="mark-gradient" x1="8" y1="8" x2="56" y2="56">
            <stop stopColor="#FF4DDA" />
            <stop offset="0.45" stopColor="#7B5CFF" />
            <stop offset="1" stopColor="#3AA5FF" />
          </linearGradient>
          <filter id="mark-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M42 8 54 15v13l-8 5v-13l-8-5 4-7Z"
          fill="url(#mark-gradient)"
          opacity="0.95"
          filter="url(#mark-glow)"
        />
        <path
          d="M22 56 10 49V36l8-5v13l8 5-4 7Z"
          fill="url(#mark-gradient)"
          opacity="0.95"
          filter="url(#mark-glow)"
        />
        <path
          d="M19 18 32 10l13 8-6 4-7-4-7 4v8l-6 4V18Z"
          fill="url(#mark-gradient)"
          opacity="0.95"
        />
        <path
          d="M45 46 32 54l-13-8 6-4 7 4 7-4v-8l6-4v16Z"
          fill="url(#mark-gradient)"
          opacity="0.95"
        />
        <path
          d="M32 18v10M32 36v10M22 32h20"
          stroke="#F5F3FF"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.88"
        />
        <circle cx="32" cy="18" r="3" fill="#C4B5FF" />
        <circle cx="22" cy="32" r="3" fill="#FF4DDA" />
        <circle cx="42" cy="32" r="3" fill="#3AA5FF" />
        <circle cx="32" cy="46" r="3" fill="#7B5CFF" />
      </svg>
    </div>
  );
}
