import { useState } from 'react';
import { Flame } from 'lucide-react';
import type { LampProduct, PaintedOverlayId } from '../data/lamps';

interface PaintedMotifSvgProps {
  motifId: PaintedOverlayId;
  className?: string;
}

export function PaintedMotifSvg({ motifId, className = '' }: PaintedMotifSvgProps) {
  switch (motifId) {
    case 'abseron-kuleyi':
      return (
        <svg viewBox="0 0 200 320" className={`w-full h-full ${className}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="windBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B3A42" stopOpacity="0.88" />
              <stop offset="52%" stopColor="#3B6163" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#8F5A31" stopOpacity="0.88" />
            </linearGradient>
          </defs>
          <rect width="200" height="320" fill="url(#windBg)" />
          <circle cx="142" cy="72" r="24" fill="#E8B968" fillOpacity="0.82" />
          <path d="M-20 120 Q45 92 105 118 T220 112" fill="none" stroke="#EBC17B" strokeWidth="4" strokeLinecap="round" strokeOpacity="0.8" />
          <path d="M-20 144 Q55 118 115 142 T220 135" fill="none" stroke="#F4D8A6" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.65" />
          <path d="M-10 175 Q60 145 120 172 T220 164 L220 320 L-10 320 Z" fill="#C28448" fillOpacity="0.78" />
          <path d="M-10 208 Q50 182 118 206 T220 198 L220 320 L-10 320 Z" fill="#9E5E32" fillOpacity="0.85" />
          <path d="M-10 245 Q65 215 130 244 T220 232 L220 320 L-10 320 Z" fill="#6F3C20" fillOpacity="0.92" />
          <path d="M-10 280 Q75 256 140 278 T220 272" fill="none" stroke="#EBC078" strokeWidth="1.8" strokeOpacity="0.55" />
        </svg>
      );

    case 'baki-eyvani':
      return (
        <svg viewBox="0 0 200 320" className={`w-full h-full ${className}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="200" height="320" fill="#2B1C16" fillOpacity="0.9" />
          {/* Top border geometry */}
          <path d="M0 24 H200 M0 32 H200 M0 286 H200 M0 294 H200" stroke="#D9A35B" strokeWidth="1.5" strokeOpacity="0.7" />
          <g stroke="#D49A52" strokeWidth="1.4" fill="none" strokeOpacity="0.8">
            <path d="M22 286 V112 Q22 68 62 56 Q100 44 100 44 Q100 44 138 56 Q178 68 178 112 V286" />
            <path d="M38 286 V120 Q38 82 100 66 Q162 82 162 120 V286" fill="#593524" fillOpacity="0.6" />
            {/* Stained glass shebeke center */}
            <polygon points="100,82 132,126 100,170 68,126" fill="#C4663A" fillOpacity="0.82" />
            <polygon points="100,98 118,126 100,154 82,126" fill="#FFC46B" fillOpacity="0.88" />
            <polygon points="62,158 84,186 62,214 40,186" fill="#2D6A73" fillOpacity="0.8" />
            <polygon points="138,158 160,186 138,214 116,186" fill="#2D6A73" fillOpacity="0.8" />
            <polygon points="100,182 124,218 100,254 76,218" fill="#8C332B" fillOpacity="0.85" />
            <line x1="100" y1="66" x2="100" y2="286" />
            <line x1="38" y1="170" x2="162" y2="170" />
            <line x1="38" y1="226" x2="162" y2="226" />
          </g>
          {/* Decorative diamond band */}
          <g fill="#EBC27A" fillOpacity="0.72">
            <circle cx="30" cy="28" r="2.2" />
            <circle cx="65" cy="28" r="2.2" />
            <circle cx="100" cy="28" r="2.2" />
            <circle cx="135" cy="28" r="2.2" />
            <circle cx="170" cy="28" r="2.2" />
            <circle cx="30" cy="290" r="2.2" />
            <circle cx="65" cy="290" r="2.2" />
            <circle cx="100" cy="290" r="2.2" />
            <circle cx="135" cy="290" r="2.2" />
            <circle cx="170" cy="290" r="2.2" />
          </g>
        </svg>
      );

    case 'qobustan-izleri':
      return (
        <svg viewBox="0 0 200 320" className={`w-full h-full ${className}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="rockBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6D4832" stopOpacity="0.72" />
              <stop offset="50%" stopColor="#4A2D1E" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#2F1B12" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <rect width="200" height="320" fill="url(#rockBg)" />
          {/* Sun spiral symbol */}
          <circle cx="100" cy="76" r="22" fill="none" stroke="#F0C786" strokeWidth="2.8" strokeOpacity="0.85" />
          <circle cx="100" cy="76" r="10" fill="#E39D52" fillOpacity="0.78" />
          <g stroke="#F0C786" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.8">
            <line x1="100" y1="44" x2="100" y2="34" />
            <line x1="100" y1="108" x2="100" y2="118" />
            <line x1="68" y1="76" x2="58" y2="76" />
            <line x1="132" y1="76" x2="142" y2="76" />
          </g>
          {/* Minimalist ancient petroglyph figures */}
          <g stroke="#F5DFBC" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeOpacity="0.85">
            {/* Figure 1 */}
            <circle cx="58" cy="158" r="5" />
            <path d="M58 164 V196 M44 176 L58 168 L74 178 M48 214 L58 196 L68 214" />
            {/* Figure 2 */}
            <circle cx="100" cy="150" r="5.5" />
            <path d="M100 156 V192 M84 166 L100 162 L116 164 M88 212 L100 192 L112 212" />
            {/* Figure 3 */}
            <circle cx="142" cy="160" r="5" />
            <path d="M142 166 V198 M128 176 L142 170 L156 178 M132 214 L142 198 L152 214" />
            {/* Ancient boat arc */}
            <path d="M24 252 Q100 286 176 252" strokeWidth="3.6" stroke="#EAB86B" />
            <path d="M56 260 V244 M78 266 V246 M100 268 V244 M122 266 V246 M144 260 V244" strokeWidth="2.4" stroke="#EAB86B" />
          </g>
          <path d="M18 128 Q100 116 182 128" fill="none" stroke="#C4663A" strokeWidth="1.6" strokeDasharray="4 6" strokeOpacity="0.7" />
        </svg>
      );

    case 'payiz-bagcasi':
      return (
        <svg viewBox="0 0 200 320" className={`w-full h-full ${className}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="200" height="320" fill="#B57A4A" fillOpacity="0.52" />
          {/* Gentle stems */}
          <g stroke="#3F2819" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeOpacity="0.82">
            <path d="M36 320 Q68 230 58 150 Q48 92 84 44" />
            <path d="M168 320 Q126 226 142 140 Q152 84 116 32" />
            <path d="M58 170 Q94 148 128 164" />
          </g>
          {/* Plane & autumn leaves */}
          <g fillOpacity="0.88">
            <path d="M84 44 C96 28 118 32 112 52 C106 64 90 62 84 44 Z" fill="#A83A26" />
            <path d="M52 114 C30 98 20 120 44 134 C58 140 62 126 52 114 Z" fill="#C4663A" />
            <path d="M142 112 C164 92 178 114 156 132 C142 142 132 126 142 112 Z" fill="#D98B38" />
            <path d="M72 178 C54 158 34 176 54 198 C68 208 82 192 72 178 Z" fill="#8E3622" />
            <path d="M124 166 C142 146 168 164 146 190 C130 202 114 182 124 166 Z" fill="#5D6B3B" />
            <path d="M98 214 C82 200 68 222 86 244 C102 256 112 230 98 214 Z" fill="#C4663A" />
            <path d="M148 242 C164 230 180 250 158 268 C142 278 134 256 148 242 Z" fill="#9E3B25" />
            <path d="M50 256 C34 244 22 264 42 280 C56 290 62 270 50 256 Z" fill="#4E5C31" />
          </g>
          {/* Golden floating specks */}
          <g fill="#FFE0A3" fillOpacity="0.72">
            <circle cx="118" cy="96" r="2.8" />
            <circle cx="64" cy="76" r="2" />
            <circle cx="132" cy="218" r="2.5" />
            <circle cx="84" cy="282" r="2.2" />
          </g>
        </svg>
      );

    case 'gece-lalesi':
      return (
        <svg viewBox="0 0 200 320" className={`w-full h-full ${className}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="tulipNight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B231E" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#2A2018" stopOpacity="0.92" />
            </linearGradient>
          </defs>
          <rect width="200" height="320" fill="url(#tulipNight)" />
          {/* Moon glow behind tulip */}
          <circle cx="100" cy="112" r="46" fill="#FFC46B" fillOpacity="0.18" />
          <circle cx="100" cy="112" r="26" fill="#FFD48D" fillOpacity="0.32" />
          {/* Stem & long leaves */}
          <path d="M100 310 Q96 225 100 144" fill="none" stroke="#5E7A56" strokeWidth="4" strokeLinecap="round" />
          <path d="M100 286 Q56 240 44 176 Q78 212 100 264" fill="#465E40" fillOpacity="0.9" />
          <path d="M100 278 Q144 232 158 182 Q122 214 100 256" fill="#55704D" fillOpacity="0.88" />
          {/* Tulip petals */}
          <path d="M100 154 C68 148 56 112 72 78 C84 96 92 102 100 108 C108 102 116 96 128 78 C144 112 132 148 100 154 Z" fill="#A93435" />
          <path d="M100 154 C80 140 82 96 100 66 C118 96 120 140 100 154 Z" fill="#CF4D3D" />
          <path d="M100 148 C90 132 92 104 100 84 C108 104 110 132 100 148 Z" fill="#F09A5A" fillOpacity="0.72" />
          {/* Tiny stars */}
          <g fill="#F8DC9E" fillOpacity="0.8">
            <circle cx="44" cy="54" r="1.8" />
            <circle cx="158" cy="48" r="2.2" />
            <circle cx="164" cy="116" r="1.5" />
            <circle cx="36" cy="128" r="1.5" />
          </g>
        </svg>
      );
  }
}

interface LampArtworkProps {
  lamp: LampProduct;
  className?: string;
  imgClassName?: string;
  litBoost?: boolean;
  priority?: boolean;
}

export function LampArtwork({
  lamp,
  className = '',
  imgClassName = '',
  litBoost = false,
  priority = false,
}: LampArtworkProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#211812] text-[#F3E9DC]/75 p-6 text-center ${className}`}
      >
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mb-3"
          style={{
            background: `radial-gradient(circle, ${lamp.glowColor}, transparent 70%)`,
          }}
        >
          <Flame className="w-7 h-7 text-[#FFC46B]" />
        </div>
        <span className="font-serif text-lg text-[#F3E9DC]">{lamp.name}</span>
        <span className="text-xs text-[#B9A896] mt-1">Əl işi gil lampa (nümunə)</span>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <img
        src={lamp.image}
        alt={`${lamp.name} — ${lamp.subtitle}`}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover object-center ${imgClassName}`}
      />

      {/* Bespoke cylindrical hand-painted SVG art mapped onto blank studio clay lamp */}
      {lamp.paintedOverlayId && (
        <div
          className="pointer-events-none absolute overflow-hidden"
          style={{
            left: '32.2%',
            top: '25.5%',
            width: '35.6%',
            height: '46.3%',
            borderRadius: '2.5% / 1.4%',
          }}
        >
          <div className="w-full h-full mix-blend-multiply opacity-[0.9]">
            <PaintedMotifSvg motifId={lamp.paintedOverlayId} />
          </div>
          {/* Warm luminous pigment glow when hovered or lights off */}
          <div
            className="absolute inset-0 mix-blend-screen transition-opacity duration-500"
            style={{
              opacity: litBoost ? 0.34 : 0.12,
              background: `radial-gradient(ellipse 68% 58% at 50% 45%, ${lamp.glowColor}, transparent 78%)`,
            }}
          />
          {/* Cylindrical 3D edge shadow to wrap artwork seamlessly around curved clay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(16,10,6,0.52) 0%, rgba(16,10,6,0.08) 18%, rgba(255,220,168,0.14) 50%, rgba(16,10,6,0.12) 82%, rgba(16,10,6,0.58) 100%)',
            }}
          />
          {/* Subtle top & bottom ceramic rim shading */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,208,130,0.22) 0%, transparent 16%, transparent 88%, rgba(12,7,4,0.42) 100%)',
            }}
          />
        </div>
      )}
    </div>
  );
}
