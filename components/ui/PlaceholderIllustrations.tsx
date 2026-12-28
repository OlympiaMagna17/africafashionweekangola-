interface IllustrationProps {
  className?: string;
}

const base = "fill-none stroke-current";

// ─── SPONSOR TIER ILLUSTRATIONS (abstract geometric brand marks) ───

/** Platinum tier: Abstract diamond/gem – suggests luxury */
export function PlatinumMark({ className = "w-16 h-10 md:w-20 md:h-12" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 100 60" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {/* Outer diamond */}
      <polygon points="50,4 90,30 50,56 10,30" />
      {/* Inner diamond */}
      <polygon points="50,14 74,30 50,46 26,30" fill="currentColor" fillOpacity="0.06" />
      {/* Center facet lines */}
      <line x1="50" y1="4" x2="50" y2="56" opacity="0.2" />
      <line x1="10" y1="30" x2="90" y2="30" opacity="0.2" />
      {/* Crown accent at top */}
      <path d="M40 4 L44 0 L50 4 L56 0 L60 4" strokeWidth="1" opacity="0.4" />
    </svg>
  );
}

/** Gold tier: Abstract hexagonal brand mark */
export function GoldMark({ className = "w-14 h-9 md:w-16 md:h-10" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 100 60" className={className} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      {/* Hexagon */}
      <polygon points="50,5 82,17 82,43 50,55 18,43 18,17" />
      {/* Inner star / asterisk */}
      <line x1="50" y1="15" x2="50" y2="45" opacity="0.4" />
      <line x1="30" y1="21" x2="70" y2="39" opacity="0.4" />
      <line x1="70" y1="21" x2="30" y2="39" opacity="0.4" />
      {/* Center dot */}
      <circle cx="50" cy="30" r="3" fill="currentColor" fillOpacity="0.15" />
    </svg>
  );
}

/** Silver tier: Abstract circular dots – minimal brand mark */
export function SilverMark({ className = "w-10 h-6 md:w-12 md:h-8" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 100 60" className={className} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      {/* Three interlocking circles */}
      <circle cx="34" cy="30" r="16" />
      <circle cx="50" cy="30" r="16" fill="currentColor" fillOpacity="0.04" />
      <circle cx="66" cy="30" r="16" />
    </svg>
  );
}

// ─── PARTNER / PARTNERSHIP ILLUSTRATION ───

/** Handshake / connection mark for partnerships */
export function PartnerMark({ className = "w-10 h-10 md:w-12 md:h-12" }: IllustrationProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
      {/* Two overlapping squares – symbolising partnership */}
      <rect x="6" y="10" width="22" height="22" rx="2" />
      <rect x="20" y="16" width="22" height="22" rx="2" fill="currentColor" fillOpacity="0.06" />
      {/* Connection dot at overlap center */}
      <circle cx="26" cy="27" r="3" fill="currentColor" fillOpacity="0.15" />
    </svg>
  );
}
