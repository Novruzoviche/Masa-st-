import { CRAFT_STEPS } from '../data/lamps';

interface CraftTimelineProps {
  lightsOn: boolean;
}

export function CraftTimeline({ lightsOn }: CraftTimelineProps) {
  return (
    <section
      id="haqqimizda"
      className="relative py-20 sm:py-28 border-t border-[#F3E9DC]/10 ambient-fade"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-[54ch] mb-14 sm:mb-16">
          <p className="text-[12px] tracking-[0.08em] text-[#FFC46B]/85 mb-2">
            Necə hazırlanır
          </p>
          <h2
            className="font-serif text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.15] font-medium text-[#F3E9DC] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Gil parçasından isti işığa qədər beş addım
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#B9A896]">
            Hər MasaÜstü lampası fabrikdə deyil, emalatxanamızda əl ilə doğulur. Orta hesabla 7–10 iş günündə tamamlanır.
          </p>
        </div>

        {/* 5-step horizontal timeline on desktop, vertical timeline on mobile */}
        <div className="relative">
          {/* Connecting filament line (desktop horizontal) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-0 right-0 top-[22px] h-px transition-all duration-700"
            style={{
              background:
                'linear-gradient(90deg, rgba(196,102,58,0.28) 0%, rgba(196,102,58,0.65) 50%, rgba(255,196,107,0.85) 100%)',
              boxShadow: lightsOn ? 'none' : '0 0 14px rgba(255, 196, 107, 0.55)',
            }}
          />

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 relative">
            {CRAFT_STEPS.map((step, index) => {
              const isLast = index === CRAFT_STEPS.length - 1;
              return (
                <li
                  key={step.number}
                  className="relative pl-12 lg:pl-0 lg:pt-12 flex flex-col gap-2"
                >
                  {/* Vertical connecting line on mobile */}
                  {index < CRAFT_STEPS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="lg:hidden absolute left-[17px] top-[38px] bottom-[-26px] w-px bg-[#C4663A]/40"
                    />
                  )}

                  {/* Step marker node */}
                  <span
                    className={`absolute left-0 top-0 lg:top-[6px] w-[34px] h-[34px] rounded-full flex items-center justify-center text-[12px] font-medium tabular-nums border transition-all duration-500 ${
                      isLast
                        ? 'bg-[#FFC46B] border-[#FFC46B] text-[#17110D] shadow-[0_0_20px_rgba(255,196,107,0.55)]'
                        : 'bg-[#17110D] border-[#C4663A]/75 text-[#FFC46B]'
                    }`}
                  >
                    {step.number}
                  </span>

                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-[22px] font-medium text-[#F3E9DC]">
                      {step.title}
                    </h3>
                    <span className="text-[12px] text-[#B9A896] tabular-nums lg:hidden">
                      {step.duration}
                    </span>
                  </div>

                  <p className="text-[14px] leading-[1.68] text-[#B9A896]">
                    {step.detail}
                  </p>

                  <span className="hidden lg:inline-block mt-1 text-[12px] text-[#FFC46B]/75 tabular-nums">
                    {step.duration}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
