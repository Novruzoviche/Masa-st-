import { Instagram, MessageCircle } from 'lucide-react';
import { BRAND_CONTACT } from '../data/lamps';

export function Footer() {
  return (
    <footer
      id="elaqe"
      className="relative border-t border-[#F3E9DC]/12 py-16 sm:py-20 bg-[#120D09] ambient-fade"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
        {/* Brand column */}
        <div>
          <a href="#top" className="font-serif text-[26px] font-semibold text-[#F3E9DC]">
            MasaÜstü
          </a>
          <p className="mt-4 text-[14px] leading-[1.7] text-[#B9A896] max-w-[30ch]">
            Gildən əl ilə yoğrulan, üzərinə istənilən rəsm və xatirə çəkilə bilən bədii stolüstü lampalar.
          </p>
        </div>

        {/* Contact & Socials */}
        <div>
          <h3 className="text-[13px] font-medium tracking-[0.06em] text-[#FFC46B]/90 mb-4">
            Əlaqə və sosial şəbəkələr
          </h3>
          <ul className="space-y-3 text-[14px] text-[#B9A896]">
            <li>
              <a
                href={`https://wa.me/${BRAND_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[#F3E9DC]/90 hover:text-[#FFC46B] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C4663A]" />
                <span className="tabular-nums">{BRAND_CONTACT.phoneDisplay}</span>
                <span className="text-[12px] text-[#B9A896]">({BRAND_CONTACT.phoneNote})</span>
              </a>
            </li>
            <li>
              <a
                href={BRAND_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[#F3E9DC]/90 hover:text-[#FFC46B] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#C4663A]" />
                <span>{BRAND_CONTACT.instagramHandle}</span>
              </a>
            </li>
            <li className="text-[13.5px]">{BRAND_CONTACT.email}</li>
            <li className="text-[13.5px]">{BRAND_CONTACT.workshopCity}</li>
          </ul>
        </div>

        {/* Delivery Info */}
        <div>
          <h3 className="text-[13px] font-medium tracking-[0.06em] text-[#FFC46B]/90 mb-4">
            Çatdırılma məlumatı
          </h3>
          <ul className="space-y-2.5 text-[14px] leading-[1.6] text-[#B9A896]">
            <li>Bakı və Abşeron daxili kuryerlə 1–2 iş günü.</li>
            <li>Bölgələrə poçt və ya xüsusi qoruyucu qablaşdırma ilə göndəriş.</li>
            <li>250 ₼ üzəri sifarişlərdə Bakı daxili çatdırılma pulsuzdur.</li>
          </ul>
        </div>

        {/* Payment Info */}
        <div>
          <h3 className="text-[13px] font-medium tracking-[0.06em] text-[#FFC46B]/90 mb-4">
            Ödəniş üsulları
          </h3>
          <ul className="space-y-2.5 text-[14px] leading-[1.6] text-[#B9A896]">
            <li>Qapıda nağd və ya kartla ödəniş (Bakı daxili).</li>
            <li>Fərdi rəsmli sifarişlərdə 50% öncədən beh.</li>
            <li>Köçürmə və onlayn kart dəstəyi.</li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mt-14 pt-6 border-t border-[#F3E9DC]/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12.5px] text-[#B9A896]">
        <p>© {new Date().getFullYear()} MasaÜstü. Bütün hüquqlar qorunur.</p>
        <p>Şəkillər, qiymətlər, rəylər və telefon nömrəsi nümunə olaraq göstərilmişdir.</p>
      </div>
    </footer>
  );
}
