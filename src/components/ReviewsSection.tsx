import { Star } from 'lucide-react';
import { SAMPLE_REVIEWS } from '../data/lamps';

export function ReviewsSection() {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="relative py-20 sm:py-24 border-t border-[#F3E9DC]/10 ambient-fade"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-12">
          <div>
            <p className="text-[12px] tracking-[0.08em] text-[#FFC46B]/85 mb-2">
              Müştəri rəyləri · Nümunə
            </p>
            <h2
              id="reviews-heading"
              className="font-serif text-[clamp(1.75rem,2.6vw,2.4rem)] leading-[1.18] font-medium text-[#F3E9DC]"
            >
              İşığımızı evində saxlayanların fikirləri
            </h2>
          </div>
          <p className="text-[13px] text-[#B9A896]">
            Aşağıdakı rəylər dizayn üçün nümunə olaraq yerləşdirilmişdir.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {SAMPLE_REVIEWS.map((review) => (
            <blockquote
              key={review.id}
              className="flex flex-col justify-between gap-6 pt-6 border-t border-[#F3E9DC]/14"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#FFC46B] mb-4"
                  aria-label={`${review.rating} ulduz`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-3.5 h-3.5 fill-current"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <p className="font-serif italic text-[17px] leading-[1.68] text-[#F3E9DC]/90">
                  “{review.quote}”
                </p>
              </div>

              <footer className="text-[13px]">
                <span className="text-[#F3E9DC] font-medium block">
                  {review.name}
                </span>
                <span className="text-[#B9A896]">
                  {review.city}
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  {review.lampBought}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
