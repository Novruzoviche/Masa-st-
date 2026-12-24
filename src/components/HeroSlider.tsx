import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Lightbulb, LightbulbOff } from 'lucide-react';
import type { LampProduct } from '../data/lamps';
import { LampArtwork } from './LampArtwork';

interface HeroSliderProps {
  lamps: LampProduct[];
  lightsOn: boolean;
  onToggleLights: () => void;
  onOrderLamp: (lamp: LampProduct) => void;
}

const AUTO_INTERVAL_MS = 6000;

export function HeroSlider({
  lamps,
  lightsOn,
  onToggleLights,
  onOrderLamp,
}: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const pointerStartX = useRef<number | null>(null);
  const isDraggingRef = useRef(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const goTo = useCallback(
    (nextIdx: number, dir?: 'next' | 'prev') => {
      const normalized = (nextIdx + lamps.length) % lamps.length;
      if (normalized === activeIndex) return;
      setDirection(dir ?? (nextIdx > activeIndex ? 'next' : 'prev'));
      setActiveIndex(normalized);
    },
    [activeIndex, lamps.length]
  );

  const goNext = useCallback(() => goTo(activeIndex + 1, 'next'), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1, 'prev'), [activeIndex, goTo]);

  // 6-second auto advance; pauses when user hovers, touches, or prefers reduced motion
  useEffect(() => {
    if (isPaused || prefersReducedMotion || lamps.length <= 1) return;
    const timer = window.setInterval(() => {
      setDirection('next');
      setActiveIndex((prev) => (prev + 1) % lamps.length);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, lamps.length, activeIndex]);

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    // Do not steal drag from buttons/links
    if ((e.target as HTMLElement).closest('button, a')) return;
    pointerStartX.current = e.clientX;
    isDraggingRef.current = true;
    setIsPaused(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!isDraggingRef.current || pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    setDragOffset(Math.max(-90, Math.min(90, delta * 0.65)));
  };

  const finishDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (dragOffset < -42) {
      goNext();
    } else if (dragOffset > 42) {
      goPrev();
    }
    pointerStartX.current = null;
    setDragOffset(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') goNext();
    if (e.key === 'ArrowLeft') goPrev();
  };

  const activeLamp = lamps[activeIndex];

  return (
    <section
      id="top"
      ref={sectionRef}
      tabIndex={0}
      aria-label="Seçilmiş lampalar slayderi"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        finishDrag();
      }}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onKeyDown={handleKeyDown}
      className="relative min-h-[85svh] w-full flex flex-col justify-between pt-[82px] pb-8 overflow-x-clip outline-none select-none cursor-grab active:cursor-grabbing"
    >
      {/* Dynamic color-adaptive ambient light field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-1000 ease-out"
        style={{
          background: `
            radial-gradient(circle at 50% 48%, ${activeLamp.glowColor} 0%, transparent 46%),
            radial-gradient(ellipse 60% 50% at 50% 58%, ${activeLamp.secondaryGlow} 0%, transparent 72%)
          `,
          opacity: lightsOn ? 0.56 : 0.92,
        }}
      />

      {/* Main 3-column stage */}
      <div className="relative z-10 flex-1 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(290px,450px)_minmax(0,1fr)] items-center gap-8 lg:gap-10">
        {/* LEFT COLUMN: Literary Story */}
        <div
          key={`story-${activeLamp.id}`}
          className="order-2 lg:order-1 flex flex-col justify-center lg:pr-4 ambient-fade"
        >
          <p
            className="animate-hero-text text-[12px] tracking-[0.08em] text-[#FFC46B]/85 mb-3"
            style={{ animationDelay: '60ms' }}
          >
            {activeLamp.seriesLabel}
            <span className="mx-2 text-[#F3E9DC]/30" aria-hidden="true">·</span>
            {activeLamp.name}
          </p>

          <h1
            className="animate-hero-text font-serif text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.12] font-medium text-[#F3E9DC] mb-5"
            style={{ textWrap: 'balance', animationDelay: '130ms' }}
          >
            {activeLamp.storyTitle}
          </h1>

          <div
            className="animate-hero-text space-y-1 text-[15px] sm:text-[16px] leading-[1.72] text-[#F3E9DC]/78 max-w-[38ch] font-light"
            style={{ animationDelay: '220ms' }}
          >
            {activeLamp.storyLines.map((line, i) => (
              <p key={i} className="italic font-serif text-[16px] sm:text-[17.5px] text-[#F3E9DC]/84">
                {line}
              </p>
            ))}
          </div>
        </div>

        {/* CENTER COLUMN: Large Lamp Photo with Soft Glowing Halo */}
        <div className="order-1 lg:order-2 flex items-center justify-center relative lamp-luminous py-2 lg:py-0">
          {/* Multi-layer adaptive warm halo behind the lamp */}
          <div
            aria-hidden="true"
            className="animate-halo-breath absolute w-[290px] h-[290px] sm:w-[400px] sm:h-[400px] lg:w-[460px] lg:h-[460px] rounded-full blur-[70px] transition-all duration-1000"
            style={{
              background: `radial-gradient(circle, ${activeLamp.glowColor} 0%, ${activeLamp.secondaryGlow} 55%, transparent 78%)`,
              opacity: lightsOn ? 0.72 : 1,
              transform: lightsOn ? 'scale(1)' : 'scale(1.18)',
            }}
          />

          <div
            key={`lamp-${activeLamp.id}`}
            className={`relative w-[260px] sm:w-[340px] lg:w-[400px] aspect-[3/4] ${
              direction === 'next' ? 'animate-hero-lamp-next' : 'animate-hero-lamp-prev'
            }`}
            style={{
              transform: dragOffset ? `translateX(${dragOffset}px)` : undefined,
            }}
          >
            <div
              className="w-full h-full overflow-hidden rounded-[6px] transition-all duration-700"
              style={{
                boxShadow: lightsOn
                  ? `0 28px 80px rgba(0,0,0,0.62), 0 0 60px ${activeLamp.glowColor}`
                  : `0 28px 90px rgba(0,0,0,0.85), 0 0 110px ${activeLamp.glowColor}`,
                filter: lightsOn ? 'brightness(1.03)' : 'brightness(1.22) contrast(1.05)',
              }}
            >
              <LampArtwork lamp={activeLamp} priority litBoost={!lightsOn} />
            </div>
          </div>
        </div>

        {/* RIGHT BOTTOM COLUMN: Price, Painting Info, Dimensions, Duration, CTA */}
        <div
          key={`meta-${activeLamp.id}`}
          className="order-3 flex flex-col justify-end lg:self-end lg:pb-12 lg:pl-6 ambient-fade"
        >
          <div className="animate-hero-text" style={{ animationDelay: '260ms' }}>
            <div className="flex items-baseline gap-2.5 mb-5">
              <span className="font-serif text-[36px] sm:text-[42px] font-medium leading-none tabular-nums text-[#F3E9DC]">
                {activeLamp.priceAzn} ₼
              </span>
              {activeLamp.isSamplePrice && (
                <span className="text-[12px] text-[#B9A896]">nümunə qiymət</span>
              )}
            </div>

            <dl className="space-y-3 border-t border-[#F3E9DC]/14 pt-4 mb-7 text-[14px]">
              <div className="flex items-start justify-between gap-4">
                <dt className="text-[#B9A896] shrink-0">Rəsm texnikası</dt>
                <dd className="text-[#F3E9DC]/92 text-right">{activeLamp.paintingInfo}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-[#B9A896] shrink-0">Ölçü</dt>
                <dd className="text-[#F3E9DC]/92 text-right tabular-nums">{activeLamp.dimensions}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-[#B9A896] shrink-0">Hazırlanma</dt>
                <dd className="text-[#F3E9DC]/92 text-right tabular-nums">{activeLamp.craftDuration}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => onOrderLamp(activeLamp)}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#C4663A] hover:bg-[#D47548] active:scale-[0.99] text-[#F3E9DC] text-[14px] font-medium tracking-[0.02em] rounded-[4px] transition-all cursor-pointer min-h-[46px] shadow-[0_10px_30px_rgba(196,102,58,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC46B]"
            >
              Sifariş et
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Controls Row: Arrows, Dots, Progress, and Ambient Lights Switch */}
      <div className="relative z-35 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 mt-8 flex flex-wrap items-center justify-between gap-4">
        {/* Slide Arrows + Counter */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Əvvəlki lampa"
            className="w-[44px] h-[44px] rounded-full border border-[#F3E9DC]/18 hover:border-[#FFC46B]/70 hover:bg-[#F3E9DC]/8 flex items-center justify-center text-[#F3E9DC] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFC46B]"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.6} />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Növbəti lampa"
            className="w-[44px] h-[44px] rounded-full border border-[#F3E9DC]/18 hover:border-[#FFC46B]/70 hover:bg-[#F3E9DC]/8 flex items-center justify-center text-[#F3E9DC] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFC46B]"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={1.6} />
          </button>
          <span className="ml-2 text-[13px] tabular-nums text-[#B9A896]">
            {String(activeIndex + 1).padStart(2, '0')} / {String(lamps.length).padStart(2, '0')}
          </span>
        </div>

        {/* Dots with subtle 6-second auto-advance fill bar */}
        <div className="flex items-center gap-2.5" role="tablist" aria-label="Slayd nöqtələri">
          {lamps.map((lamp, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={lamp.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${lamp.name} slaydına keç`}
                onClick={() => goTo(idx)}
                className="relative py-3 px-0.5 cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#FFC46B]"
              >
                <span
                  className={`block h-[2.5px] rounded-full overflow-hidden transition-all duration-300 ${
                    isActive
                      ? 'w-11 bg-[#F3E9DC]/24'
                      : 'w-4 bg-[#F3E9DC]/24 group-hover:bg-[#F3E9DC]/48'
                  }`}
                >
                  {isActive && (
                    <span
                      key={`${activeIndex}-${isPaused}`}
                      className={`block h-full w-full bg-[#FFC46B] ${
                        !isPaused && !prefersReducedMotion ? 'animate-slide-progress' : ''
                      }`}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Ambient Room Light Switch */}
        <button
          type="button"
          onClick={onToggleLights}
          aria-pressed={!lightsOn}
          className={`flex items-center gap-2.5 px-4 py-2.5 rounded-full border text-[13px] font-medium transition-all cursor-pointer min-h-[44px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FFC46B] ${
            lightsOn
              ? 'border-[#F3E9DC]/20 text-[#F3E9DC]/88 hover:border-[#FFC46B]/60 hover:text-[#FFC46B] bg-[#211812]/50'
              : 'border-[#FFC46B]/70 text-[#17110D] bg-[#FFC46B] shadow-[0_0_26px_rgba(255,196,107,0.45)]'
          }`}
        >
          {lightsOn ? (
            <>
              <LightbulbOff className="w-4 h-4" strokeWidth={1.8} />
              <span>İşığı söndür</span>
            </>
          ) : (
            <>
              <Lightbulb className="w-4 h-4" strokeWidth={1.8} />
              <span>İşığı yandır</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
