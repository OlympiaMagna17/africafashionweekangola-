interface IllustrationProps {
  className?: string;
}

const base = "fill-none stroke-current";

// ─── DESIGNER ILLUSTRATIONS (8 fashion-themed icons) ───

export function DesignerIllustration({ variant }: { variant: number }) {
  const illustrations = [
    DressForm,
    Scissors,
    Hanger,
    HighHeel,
    NeedleThread,
    FabricDrape,
    SketchPencil,
    SewingButton,
  ];
  const Component = illustrations[variant % illustrations.length];
  return <Component className="w-14 h-[4.67rem] md:w-[4.5rem] md:h-24" />;
}

/** Classic dressmaker's mannequin */
function DressForm({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 48 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="24" cy="7" r="4" />
      <line x1="24" y1="11" x2="24" y2="15" />
      <path
        d="M15 19 Q15 15 24 15 Q33 15 33 19 L31 30 L32 42 Q28 45 24 45 Q20 45 16 42 L17 30 Z"
        fill="currentColor"
        fillOpacity="0.06"
      />
      <line x1="24" y1="45" x2="24" y2="54" />
      <ellipse cx="24" cy="56" rx="9" ry="3" />
    </svg>
  );
}

/** Fashion scissors */
function Scissors({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 48 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="13" cy="48" r="6" />
      <circle cx="35" cy="48" r="6" />
      <line x1="18" y1="44" x2="33" y2="16" />
      <line x1="30" y1="44" x2="15" y2="16" />
      <circle cx="24" cy="30" r="2" fill="currentColor" fillOpacity="0.15" />
    </svg>
  );
}

/** Clothes hanger with garment outline */
function Hanger({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 48 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 16 Q28 10 26 6 Q24 3 22 6 Q20 10 24 16" />
      <path d="M24 16 L7 34 L41 34 Z" />
      <path
        d="M9 34 L11 52 L37 52 L39 34"
        fill="currentColor"
        fillOpacity="0.04"
        strokeDasharray="3 3"
        strokeWidth="1"
      />
    </svg>
  );
}

/** Elegant high heel shoe */
function HighHeel({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 48 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M6 46 Q10 42 18 41 Q28 40 32 30 L34 24 Q36 22 37 24 L37 38 L40 46 Z"
        fill="currentColor"
        fillOpacity="0.06"
      />
      <line x1="37" y1="24" x2="37" y2="46" />
      <line x1="6" y1="46" x2="40" y2="46" strokeWidth="1.8" />
    </svg>
  );
}

/** Sewing needle with flowing thread */
function NeedleThread({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 48 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {/* Needle */}
      <line x1="30" y1="8" x2="18" y2="44" strokeWidth="1.6" />
      <circle cx="31" cy="6" r="2" strokeWidth="1" />
      {/* Thread flowing from eye */}
      <path
        d="M33 6 Q38 12 28 18 Q18 24 28 30 Q36 35 26 42 Q20 46 14 52"
        strokeWidth="1"
        opacity="0.6"
      />
    </svg>
  );
}

/** Draped fabric / textile */
function FabricDrape({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 48 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M8 14 Q16 10 24 14 Q32 18 40 14 L40 50 Q32 46 24 50 Q16 54 8 50 Z"
        fill="currentColor"
        fillOpacity="0.05"
      />
      <path d="M8 26 Q16 22 24 26 Q32 30 40 26" opacity="0.5" />
      <path d="M8 38 Q16 34 24 38 Q32 42 40 38" opacity="0.35" />
    </svg>
  );
}

/** Fashion design sketch pencil */
function SketchPencil({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 48 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      {/* Pencil body */}
      <rect x="20" y="8" width="8" height="36" rx="1" fill="currentColor" fillOpacity="0.05" />
      {/* Pencil tip */}
      <path d="M20 44 L24 54 L28 44" fill="currentColor" fillOpacity="0.1" />
      {/* Eraser band */}
      <line x1="20" y1="12" x2="28" y2="12" strokeWidth="1.8" />
      {/* Sketch lines drawn */}
      <path d="M10 48 Q14 44 18 48" opacity="0.4" strokeWidth="1" />
      <line x1="30" y1="52" x2="38" y2="52" opacity="0.3" strokeWidth="1" />
      <line x1="32" y1="48" x2="40" y2="48" opacity="0.2" strokeWidth="1" />
    </svg>
  );
}

/** Decorative button with cross stitch */
function SewingButton({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 48 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="24" cy="32" r="16" />
      <circle cx="24" cy="32" r="12" opacity="0.4" />
      {/* Four button holes */}
      <circle cx="20" cy="28" r="2" fill="currentColor" fillOpacity="0.12" />
      <circle cx="28" cy="28" r="2" fill="currentColor" fillOpacity="0.12" />
      <circle cx="20" cy="36" r="2" fill="currentColor" fillOpacity="0.12" />
      <circle cx="28" cy="36" r="2" fill="currentColor" fillOpacity="0.12" />
      {/* Thread cross */}
      <line x1="20" y1="28" x2="28" y2="36" opacity="0.5" />
      <line x1="28" y1="28" x2="20" y2="36" opacity="0.5" />
    </svg>
  );
}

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
