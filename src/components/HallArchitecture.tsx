import './HallArchitecture.css';

/**
 * Symmetrical midnight-navy grand hall backdrop with fluted silver pilasters,
 * recessed arched niches, cornice moulding, and a suspended crystal chandelier.
 */
export function HallArchitecture() {
  return (
    <div className="hall-architecture" aria-hidden="true">
      <div className="hall-walls" />
      <div className="hall-cornice" />

      <div className="hall-arches">
        <div className="hall-arch-niche" />
        <div className="hall-arch-niche" />
        <div className="hall-arch-niche" />
      </div>

      <div className="hall-colonnade">
        <div className="hall-pilaster" />
        <div className="hall-pilaster" />
      </div>

      <div className="hall-floor">
        <div className="hall-floor__grid" />
      </div>
    </div>
  );
}

/**
 * Ceiling chandelier suspended above the Grand Hall entrance heading so it
 * remains anchored at the top of the hall as visitors scroll down the gallery.
 */
export function HallChandelier() {
  return (
    <div className="hall-chandelier-layer" aria-hidden="true">
      <div className="hall-chandelier__aura" />

      <svg className="hall-chandelier" viewBox="0 0 320 190" fill="none">
        <defs>
          <linearGradient id="chand-silver" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EBF0F7" />
            <stop offset="50%" stopColor="#B8C4D4" />
            <stop offset="100%" stopColor="#6F829C" />
          </linearGradient>
          <radialGradient id="chand-bulb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#E6EDF7" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#C5CEDA" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Suspension stem & canopy */}
        <path d="M138 0 H182 L172 14 H148 Z" fill="url(#chand-silver)" opacity="0.82" />
        <line x1="160" y1="14" x2="160" y2="108" stroke="url(#chand-silver)" strokeWidth="2.4" />
        <ellipse cx="160" cy="52" rx="14" ry="5" fill="url(#chand-silver)" opacity="0.7" />
        <ellipse cx="160" cy="108" rx="22" ry="7" fill="url(#chand-silver)" opacity="0.85" />

        {/* Upper crystal tier arms */}
        <path d="M160 56 C126 56 106 72 96 92" stroke="url(#chand-silver)" strokeWidth="1.4" opacity="0.8" />
        <path d="M160 56 C194 56 214 72 224 92" stroke="url(#chand-silver)" strokeWidth="1.4" opacity="0.8" />
        <path d="M160 58 C138 66 132 82 128 96" stroke="url(#chand-silver)" strokeWidth="1.2" opacity="0.75" />
        <path d="M160 58 C182 66 188 82 192 96" stroke="url(#chand-silver)" strokeWidth="1.2" opacity="0.75" />

        {/* Lower wide silver arms */}
        <path d="M160 108 C110 106 66 94 42 74" stroke="url(#chand-silver)" strokeWidth="1.8" opacity="0.86" />
        <path d="M160 108 C210 106 254 94 278 74" stroke="url(#chand-silver)" strokeWidth="1.8" opacity="0.86" />
        <path d="M160 110 C122 118 90 116 74 102" stroke="url(#chand-silver)" strokeWidth="1.5" opacity="0.82" />
        <path d="M160 110 C198 118 230 116 246 102" stroke="url(#chand-silver)" strokeWidth="1.5" opacity="0.82" />

        {/* Draped crystal swags */}
        <path d="M44 78 Q102 132 160 114 Q218 132 276 78" stroke="#E4ECF6" strokeWidth="0.9" strokeDasharray="2 3" opacity="0.62" />
        <path d="M76 104 Q118 144 160 122 Q202 144 244 104" stroke="#E4ECF6" strokeWidth="0.8" strokeDasharray="2 3" opacity="0.54" />
        <path d="M98 92 Q129 116 160 108 Q191 116 222 92" stroke="#DCE5F2" strokeWidth="0.8" strokeDasharray="1.5 2.5" opacity="0.48" />

        {/* Hanging crystal drops */}
        <path d="M160 115 L155 138 L160 156 L165 138 Z" fill="url(#chand-silver)" opacity="0.85" />
        <path d="M42 80 L39 94 L42 103 L45 94 Z" fill="#E6EDF7" opacity="0.72" />
        <path d="M278 80 L275 94 L278 103 L281 94 Z" fill="#E6EDF7" opacity="0.72" />
        <path d="M74 106 L71.5 117 L74 125 L76.5 117 Z" fill="#DDE6F2" opacity="0.66" />
        <path d="M246 106 L243.5 117 L246 125 L248.5 117 Z" fill="#DDE6F2" opacity="0.66" />

        {/* Soft luminous candle lights */}
        <circle cx="42" cy="70" r="14" fill="url(#chand-bulb)" />
        <circle cx="74" cy="98" r="12" fill="url(#chand-bulb)" />
        <circle cx="96" cy="88" r="11" fill="url(#chand-bulb)" />
        <circle cx="128" cy="92" r="10" fill="url(#chand-bulb)" />
        <circle cx="160" cy="100" r="15" fill="url(#chand-bulb)" />
        <circle cx="192" cy="92" r="10" fill="url(#chand-bulb)" />
        <circle cx="224" cy="88" r="11" fill="url(#chand-bulb)" />
        <circle cx="246" cy="98" r="12" fill="url(#chand-bulb)" />
        <circle cx="278" cy="70" r="14" fill="url(#chand-bulb)" />
      </svg>
    </div>
  );
}
