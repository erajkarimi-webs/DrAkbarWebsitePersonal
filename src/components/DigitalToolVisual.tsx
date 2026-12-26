import type { DigitalTool } from '../data/profile';

interface DigitalToolVisualProps {
  visualType: DigitalTool['visualType'];
  name: string;
}

/**
 * Architectural technical-plate SVG visuals used for digital tools without supplied screenshots.
 */
export function DigitalToolVisual({ visualType, name }: DigitalToolVisualProps) {
  const font = 'Gill Sans, Gill Sans MT, Source Sans 3, Arial, sans-serif';

  return (
    <div
      className="relative aspect-[16/9] w-full rounded overflow-hidden bg-[#132338] border border-[#233852] flex items-center justify-center"
      aria-label={`${name} schematic preview`}
    >
      {visualType === 'calculator' && (
        <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.07)" strokeWidth="1">
            <line x1="0" y1="45" x2="320" y2="45" />
            <line x1="0" y1="90" x2="320" y2="90" />
            <line x1="0" y1="135" x2="320" y2="135" />
            <line x1="80" y1="0" x2="80" y2="180" />
            <line x1="160" y1="0" x2="160" y2="180" />
            <line x1="240" y1="0" x2="240" y2="180" />
          </g>
          <path
            d="M42 64 L88 128 L232 128 L278 64"
            fill="none"
            stroke="#5CC4C9"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M62 91 L258 91" stroke="#C7F0F2" strokeWidth="1.25" strokeDasharray="5 5" />
          <path d="M62 91 L88 128 L232 128 L258 91 Z" fill="rgba(92,196,201,0.14)" />
          <text x="160" y="52" textAnchor="middle" fill="#D4DFEA" fontSize="11.5" fontFamily={font}>
            Q = (1/n) · A · R^(2/3) · S^(1/2)
          </text>
          <text x="160" y="154" textAnchor="middle" fill="#5CC4C9" fontSize="11" fontFamily={font}>
            Hydraulics &amp; Civil Engineering Suite
          </text>
        </svg>
      )}

      {visualType === 'flood' && (
        <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
          <g stroke="rgba(255,255,255,0.07)" strokeWidth="1">
            <line x1="36" y1="138" x2="288" y2="138" />
            <line x1="36" y1="98" x2="288" y2="98" />
            <line x1="36" y1="58" x2="288" y2="58" />
          </g>
          <path
            d="M36 138 C76 138, 96 126, 122 86 C140 58, 158 46, 174 66 C198 96, 224 134, 288 136"
            fill="rgba(92,196,201,0.14)"
            stroke="#5CC4C9"
            strokeWidth="2.25"
          />
          <line x1="36" y1="92" x2="288" y2="92" stroke="#D7A86E" strokeWidth="1.4" strokeDasharray="6 4" />
          <text x="42" y="85" fill="#D7A86E" fontSize="10.5" fontFamily={font}>
            Mitigation threshold
          </text>
          <text x="160" y="160" textAnchor="middle" fill="#D4DFEA" fontSize="11" fontFamily={font}>
            BoM Forecast · Cost-Benefit Hydrograph
          </text>
        </svg>
      )}

      {visualType === 'reservoir' && (
        <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
          <rect x="44" y="42" width="232" height="28" fill="rgba(92,196,201,0.26)" rx="2" />
          <rect x="44" y="72" width="232" height="24" fill="rgba(92,196,201,0.14)" rx="2" />
          <rect x="44" y="98" width="232" height="36" fill="rgba(15,28,46,0.9)" stroke="rgba(92,196,201,0.35)" rx="2" />
          <text x="54" y="60" fill="#F0FAFB" fontSize="10.5" fontFamily={font}>
            Epilimnion · forecast layer
          </text>
          <text x="54" y="88" fill="#C4DCE0" fontSize="10.5" fontFamily={font}>
            Metalimnion · gradient
          </text>
          <text x="54" y="120" fill="#9BB3BF" fontSize="10.5" fontFamily={font}>
            Hypolimnion · nutrient cycling
          </text>
          <text x="160" y="156" textAnchor="middle" fill="#5CC4C9" fontSize="11" fontFamily={font}>
            Reservoir Water-Quality ML Forecast
          </text>
        </svg>
      )}

      {visualType === 'geoenergy' && (
        <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
          <g fill="none" stroke="rgba(215,168,110,0.3)" strokeWidth="1.1">
            <ellipse cx="160" cy="86" rx="108" ry="44" />
            <ellipse cx="160" cy="86" rx="76" ry="30" />
            <ellipse cx="160" cy="86" rx="44" ry="17" />
          </g>
          <g stroke="#D7A86E" strokeWidth="1.4" opacity="0.85">
            <line x1="92" y1="74" x2="152" y2="90" />
            <line x1="152" y1="90" x2="226" y2="72" />
            <line x1="152" y1="90" x2="196" y2="112" />
          </g>
          <circle cx="92" cy="74" r="3.5" fill="#D7A86E" />
          <circle cx="152" cy="90" r="4.5" fill="#FFFFFF" stroke="#D7A86E" strokeWidth="2" />
          <circle cx="226" cy="72" r="3.5" fill="#D7A86E" />
          <circle cx="196" cy="112" r="3.5" fill="#D7A86E" />
          <text x="160" y="156" textAnchor="middle" fill="#EAD4B8" fontSize="11" fontFamily={font}>
            AlDhafer International Planning Tool
          </text>
        </svg>
      )}

      {visualType === 'corporate' && (
        <svg viewBox="0 0 320 180" className="w-full h-full" aria-hidden="true">
          <rect x="86" y="48" width="148" height="74" rx="6" fill="rgba(215,168,110,0.09)" stroke="#D7A86E" strokeWidth="1.75" />
          <line x1="86" y1="90" x2="234" y2="90" stroke="#D7A86E" strokeWidth="1.35" strokeDasharray="6 4" />
          <line x1="112" y1="48" x2="112" y2="122" stroke="rgba(255,255,255,0.16)" />
          <line x1="160" y1="48" x2="160" y2="122" stroke="rgba(255,255,255,0.16)" />
          <line x1="208" y1="48" x2="208" y2="122" stroke="rgba(255,255,255,0.16)" />
          <text x="160" y="146" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontFamily={font}>
            aldhaferinternational.com
          </text>
          <text x="160" y="162" textAnchor="middle" fill="#D7A86E" fontSize="10.5" fontFamily={font}>
            Tank Calibration · ATG · 200+ Stations
          </text>
        </svg>
      )}
    </div>
  );
}
