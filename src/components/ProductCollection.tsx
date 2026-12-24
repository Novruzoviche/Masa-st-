import { useCallback, useEffect, useRef, useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import type { LampProduct } from '../data/lamps';
import { LampArtwork } from './LampArtwork';

interface ProductCollectionProps {
  lamps: LampProduct[];
  lightsOn: boolean;
  onAddToCart: (lamp: LampProduct) => void;
}

interface TiltState {
  rx: number;
  ry: number;
  px: number;
  py: number;
}

const DEFAULT_TILT: TiltState = { rx: 0, ry: 0, px: 50, py: 50 };

export function ProductCollection({
  lamps,
  lightsOn,
  onAddToCart,
}: ProductCollectionProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [tilts, setTilts] = useState<Record<string, TiltState>>({});
  const [detailLamp, setDetailLamp] = useState<LampProduct | null>(null);
  const [isTouchMode, setIsTouchMode] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const hoverMq = window.matchMedia('(hover: none)');
    setIsTouchMode(hoverMq.matches);
    const onHoverChange = (e: MediaQueryListEvent) => setIsTouchMode(e.matches);
    hoverMq.addEventListener('change', onHoverChange);

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(motionMq.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    motionMq.addEventListener('change', onMotionChange);

    return () => {
      hoverMq.removeEventListener('change', onHoverChange);
      motionMq.removeEventListener('change', onMotionChange);
    };
  }, []);

  // Dismiss active card on mobile when tapping outside
  useEffect(() => {
    if (!isTouchMode || !activeId) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (gridRef.current && !gridRef.current.contains(e.target as Node)) {
        setActiveId(null);
      }
    };
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('mousedown', handleOutside);
    return () => {
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('mousedown', handleOutside);
    };
  }, [isTouchMode, activeId]);

  const handleMouseMove = useCallback(
    (id: string, e: React.MouseEvent<HTMLElement>) => {
      if (isTouchMode || reducedMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      setTilts((prev) => ({
        ...prev,
        [id]: {
          rx: (0.5 - ny) * 9,
          ry: (nx - 0.5) * 9,
          px: nx * 100,
          py: ny * 100,
        },
      }));
    },
    [isTouchMode, reducedMotion]
  );

  const handleMouseLeave = useCallback((id: string) => {
    setActiveId((prev) => (prev === id ? null : prev));
    setTilts((prev) => ({ ...prev, [id]: DEFAULT_TILT }));
  }, []);

  const handleCardTap = (lamp: LampProduct) => {
    if (isTouchMode) {
      if (activeId !== lamp.id) {
        setActiveId(lamp.id);
      } else {
        setDetailLamp(lamp);
      }
    } else {
      setDetailLamp(lamp);
    }
  };

  return (
    <section
      id="kolleksiya"
      className="relative py-20 sm:py-28 border-t border-[#F3E9DC]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-14 ambient-fade">
          <div>
            <p className="text-[12px] tracking-[0.08em] text-[#FFC46B]/85 mb-2">
              Əl işi kolleksiya
            </p>
            <h2
              className="font-serif text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.15] font-medium text-[#F3E9DC]"
              style={{ textWrap: 'balance' }}
            >
              On lampa, on fərqli axşam hekayəsi
            </h2>
          </div>
          <p className="text-[14px] text-[#B9A896] max-w-[34ch] leading-relaxed">
            Lampanın işığını görmək üçün üzərinə gəlin{isTouchMode ? ' və ya toxunun' : ''}. Qiymətlər nümunə xarakterlidir.
          </p>
        </div>

        {/* FLEXBOX Grid: 5 cols desktop, 3 cols tablet, 2 cols mobile */}
        <div
          ref={gridRef}
          className="flex flex-wrap gap-3.5 sm:gap-5"
        >
          {lamps.map((lamp) => {
            const isActive = activeId === lamp.id;
            const isDimmed = activeId !== null && !isActive;
            const tilt = tilts[lamp.id] ?? DEFAULT_TILT;

            return (
              <article
                key={lamp.id}
                onMouseEnter={() => {
                  if (!isTouchMode) setActiveId(lamp.id);
                }}
                onMouseMove={(e) => handleMouseMove(lamp.id, e)}
                onMouseLeave={() => handleMouseLeave(lamp.id)}
                onFocus={() => setActiveId(lamp.id)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                    setActiveId((prev) => (prev === lamp.id ? null : prev));
                  }
                }}
                onClick={() => handleCardTap(lamp)}
                className="lamp-card-perspective lamp-luminous basis-[calc(50%-0.4375rem)] md:basis-[calc(33.333%-0.834rem)] lg:basis-[calc(20%-1rem)] flex flex-col cursor-pointer"
              >
                <div
                  className="lamp-card-inner relative flex flex-col h-full rounded-[6px] overflow-hidden bg-[#1F1611] border border-[#F3E9DC]/8"
                  style={{
                    transform: isActive && !reducedMotion
                      ? `translateY(-8px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
                      : 'translateY(0px) rotateX(0deg) rotateY(0deg)',
                    opacity: isDimmed ? 0.56 : 1,
                    filter: isDimmed ? 'saturate(0.75)' : 'none',
                    boxShadow: isActive
                      ? `0 22px 46px rgba(0,0,0,0.68), 0 0 38px ${lamp.glowColor}`
                      : !lightsOn
                      ? `0 12px 32px rgba(0,0,0,0.75), 0 0 28px ${lamp.glowColor}`
                      : '0 8px 24px rgba(0,0,0,0.28)',
                    borderColor: isActive
                      ? 'rgba(255, 196, 107, 0.36)'
                      : 'rgba(243, 233, 220, 0.08)',
                  }}
                >
                  {/* Image container */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#140E0A]">
                    <LampArtwork
                      lamp={lamp}
                      litBoost={isActive || !lightsOn}
                      imgClassName="lamp-card-photo"
                    />

                    {/* Warm illumination layer when lamp "turns on" */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 transition-opacity duration-400"
                      style={{
                        opacity: isActive ? 0.42 : !lightsOn ? 0.25 : 0,
                        background: `radial-gradient(ellipse 75% 65% at 50% 42%, ${lamp.glowColor}, transparent 75%)`,
                        mixBlendMode: 'screen',
                      }}
                    />

                    {/* Cursor-following warm spotlight */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                      style={{
                        opacity: isActive && !isTouchMode ? 1 : 0,
                        background: `radial-gradient(220px circle at ${tilt.px}% ${tilt.py}%, rgba(255, 224, 172, 0.28), transparent 68%)`,
                      }}
                    />

                    {/* Slide-up short description + Add to cart drawer on hover/tap */}
                    <div
                      className={`absolute inset-x-0 bottom-0 p-3.5 sm:p-4 bg-gradient-to-t from-[#120C08] via-[#120C08]/94 to-transparent pt-12 transition-all duration-350 ${
                        isActive
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-full opacity-0 pointer-events-none'
                      }`}
                    >
                      <p className="text-[12px] sm:text-[12.5px] leading-[1.45] text-[#F3E9DC]/88 line-clamp-2 mb-3">
                        {lamp.shortDescription}
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddToCart(lamp);
                        }}
                        className="w-full py-2.5 px-3 bg-[#C4663A] hover:bg-[#D47548] active:scale-[0.98] text-[#F3E9DC] text-[12.5px] font-medium rounded-[4px] flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[40px] focus-visible:outline-2 focus-visible:outline-[#FFC46B]"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.8} />
                        <span>Səbətə at</span>
                      </button>
                    </div>
                  </div>

                  {/* Card base metadata (name + price baseline aligned) */}
                  <div className="p-3.5 sm:p-4 flex flex-col justify-between gap-1.5 flex-1">
                    <h3 className="font-serif text-[16px] sm:text-[17px] leading-[1.25] font-medium text-[#F3E9DC] group-hover:text-[#FFC46B]">
                      {lamp.name}
                    </h3>
                    <div className="flex items-baseline justify-between gap-2 mt-auto">
                      <span className="text-[12px] text-[#B9A896] truncate">
                        {lamp.seriesLabel}
                      </span>
                      <span className="text-[15px] font-medium tabular-nums text-[#FFC46B] shrink-0">
                        {lamp.priceAzn} ₼
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Clean Lamp Detail Quick-View Modal */}
      {detailLamp && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-lamp-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/78 backdrop-blur-sm"
          onClick={() => setDetailLamp(null)}
        >
          <div
            className="relative w-full max-w-[780px] bg-[#1E1611] border border-[#F3E9DC]/14 rounded-[8px] overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-[0_32px_90px_rgba(0,0,0,0.8)] max-h-[90svh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDetailLamp(null)}
              aria-label="Bağla"
              className="absolute top-3 right-3 z-10 w-[40px] h-[40px] rounded-full bg-[#17110D]/80 text-[#F3E9DC] hover:text-[#FFC46B] flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[3/4] md:aspect-auto md:min-h-[420px] bg-[#120D09]">
              <LampArtwork lamp={detailLamp} litBoost />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-[12px] text-[#FFC46B]/90 tracking-[0.06em] mb-2">
                  {detailLamp.seriesLabel}
                </p>
                <h3
                  id="detail-lamp-title"
                  className="font-serif text-[28px] leading-[1.18] font-medium text-[#F3E9DC] mb-1.5"
                >
                  {detailLamp.name}
                </h3>
                <p className="text-[14px] text-[#B9A896] mb-5">
                  {detailLamp.subtitle}
                </p>

                <div className="space-y-0.5 font-serif italic text-[15.5px] leading-[1.68] text-[#F3E9DC]/86 mb-6">
                  {detailLamp.storyLines.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>

                <dl className="space-y-2.5 text-[13.5px] border-t border-[#F3E9DC]/12 pt-4">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#B9A896]">Rəsm</dt>
                    <dd className="text-[#F3E9DC]/92 text-right">{detailLamp.paintingInfo}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#B9A896]">Ölçü</dt>
                    <dd className="text-[#F3E9DC]/92 tabular-nums">{detailLamp.dimensions}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#B9A896]">Hazırlanma</dt>
                    <dd className="text-[#F3E9DC]/92 tabular-nums">{detailLamp.craftDuration}</dd>
                  </div>
                </dl>
              </div>

              <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#F3E9DC]/12">
                <div>
                  <span className="font-serif text-[28px] font-medium tabular-nums text-[#F3E9DC]">
                    {detailLamp.priceAzn} ₼
                  </span>
                  <span className="block text-[11.5px] text-[#B9A896]">nümunə qiymət</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(detailLamp);
                    setDetailLamp(null);
                  }}
                  className="px-6 py-3 bg-[#C4663A] hover:bg-[#D47548] text-[#F3E9DC] text-[14px] font-medium rounded-[4px] flex items-center gap-2 transition-colors cursor-pointer min-h-[44px]"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Səbətə at</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
