import { site } from '../config/site';

interface VisualArtProps {
  variant: number;
  label?: string;
}

/**
 * Monochrome geometric studies used as editorial artwork for project entries.
 * These are abstract compositions, not fabricated project screenshots.
 */
export function VisualArt({ variant, label }: VisualArtProps) {
  const v = Math.abs(variant) % 6;
  const stroke = 'rgba(255,255,255,0.28)';
  const strokeBold = 'rgba(255,255,255,0.62)';

  return (
    <svg viewBox="0 0 640 360" role="img" aria-label={label ?? 'Monochrome geometric study'}>
      <rect width="640" height="360" fill="#0d0d0d" />
      <g stroke={stroke} strokeWidth="1" fill="none">
        {Array.from({ length: 8 }, (_, i) => (
          <line key={`v${i}`} x1={(i + 1) * 80} y1="0" x2={(i + 1) * 80} y2="360" />
        ))}
        {Array.from({ length: 4 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={(i + 1) * 72} x2="640" y2={(i + 1) * 72} />
        ))}
      </g>

      {v === 0 && (
        <g fill="none">
          <rect x="160" y="72" width="320" height="216" stroke={strokeBold} strokeWidth="1.2" />
          <rect x="200" y="108" width="240" height="144" stroke={stroke} strokeWidth="1" />
          <rect x="240" y="144" width="160" height="72" stroke={strokeBold} strokeWidth="1" />
          <line x1="160" y1="72" x2="480" y2="288" stroke={stroke} strokeWidth="1" />
        </g>
      )}

      {v === 1 && (
        <g fill="none">
          <circle cx="320" cy="180" r="108" stroke={strokeBold} strokeWidth="1.2" />
          <circle cx="320" cy="180" r="72" stroke={stroke} strokeWidth="1" />
          <circle cx="320" cy="180" r="36" stroke={strokeBold} strokeWidth="1" />
          <line x1="120" y1="180" x2="520" y2="180" stroke={stroke} strokeWidth="1" />
          <line x1="320" y1="40" x2="320" y2="320" stroke={stroke} strokeWidth="1" />
        </g>
      )}

      {v === 2 && (
        <g fill="none">
          <path d="M160 288V72h320v216" stroke={strokeBold} strokeWidth="1.2" />
          <path d="M200 288V112h240v176" stroke={stroke} strokeWidth="1" />
          <path d="M240 288V152h160v136" stroke={strokeBold} strokeWidth="1" />
          <path d="M280 288V192h80v96" stroke={stroke} strokeWidth="1" />
        </g>
      )}

      {v === 3 && (
        <g fill="none">
          <rect x="200" y="72" width="240" height="216" stroke={strokeBold} strokeWidth="1.2" />
          <line x1="200" y1="144" x2="440" y2="144" stroke={strokeBold} strokeWidth="1" />
          <line x1="200" y1="216" x2="440" y2="216" stroke={stroke} strokeWidth="1" />
          <line x1="280" y1="72" x2="280" y2="288" stroke={stroke} strokeWidth="1" />
          <line x1="360" y1="72" x2="360" y2="288" stroke={stroke} strokeWidth="1" />
          <circle cx="320" cy="180" r="24" fill="#050505" stroke={strokeBold} strokeWidth="1.2" />
        </g>
      )}

      {v === 4 && (
        <g fill="none">
          <path d="M160 288L320 72l160 216H160Z" stroke={strokeBold} strokeWidth="1.2" />
          <path d="M220 288L320 144l100 144H220Z" stroke={stroke} strokeWidth="1" />
          <line x1="160" y1="288" x2="480" y2="72" stroke={stroke} strokeWidth="1" />
          <line x1="160" y1="72" x2="480" y2="288" stroke={stroke} strokeWidth="1" />
        </g>
      )}

      {v === 5 && (
        <g>
          <rect x="200" y="72" width="240" height="216" fill="#050505" stroke={strokeBold} strokeWidth="1.2" />
          <image href={site.logoLocal} x="256" y="128" width="128" height="128" opacity="0.9" />
          <line x1="160" y1="180" x2="200" y2="180" stroke={strokeBold} strokeWidth="1" />
          <line x1="440" y1="180" x2="480" y2="180" stroke={strokeBold} strokeWidth="1" />
        </g>
      )}

      <g fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="rgba(255,255,255,0.4)" letterSpacing="1.5">
        <text x="16" y="22">NEk LABS / STUDY 0{v + 1}</text>
        <text x="624" y="344" textAnchor="end">MONOCHROME</text>
      </g>
    </svg>
  );
}
