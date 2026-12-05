/** Lightweight static version of the sculpture for mobile, no-WebGL and loading states. */
export function HeroFallback() {
  return (
    <svg viewBox="0 0 400 400" className="size-full" aria-hidden="true">
      <defs>
        <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset=".45" stopColor="#bfc4cc" /><stop offset="1" stopColor="#70747c" /></linearGradient>
        <radialGradient id="glass" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#ffffff" stopOpacity=".95" /><stop offset="1" stopColor="#c9d6ff" stopOpacity=".55" /></radialGradient>
      </defs>
      <ellipse cx="200" cy="362" rx="112" ry="13" fill="#17191d" opacity=".08" />
      <circle cx="200" cy="190" r="122" fill="none" stroke="url(#chrome)" strokeWidth="34" />
      <ellipse cx="200" cy="190" rx="50" ry="122" fill="none" stroke="url(#chrome)" strokeWidth="20" opacity=".9" />
      <circle cx="200" cy="190" r="60" fill="url(#glass)" stroke="#ffffff" strokeOpacity=".7" />
      <circle cx="200" cy="190" r="15" fill="#dfe3ea" />
    </svg>
  );
}
