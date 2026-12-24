import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#kolleksiya', label: 'Kolleksiya' },
  { href: '#oz-resmin', label: 'Öz rəsmin' },
  { href: '#haqqimizda', label: 'Haqqımızda' },
  { href: '#elaqe', label: 'Əlaqə' },
];

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-500 ${
        scrolled
          ? 'bg-[#17110D]/90 backdrop-blur-md border-b border-[#F3E9DC]/10'
          : 'bg-gradient-to-b from-[#17110D]/88 via-[#17110D]/45 to-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-[70px] flex items-center justify-between gap-8">
        {/* Zone 1: Single wordmark */}
        <a
          href="#top"
          className="font-serif text-[23px] sm:text-[26px] font-semibold tracking-[-0.01em] text-[#F3E9DC] hover:text-[#FFC46B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC46B]"
        >
          MasaÜstü
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label="Əsas menyu"
          className="hidden md:flex items-center gap-8 text-[14px] font-normal tracking-[0.01em] text-[#F3E9DC]/82"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#F3E9DC] transition-colors after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-[#FFC46B] after:scale-x-0 after:origin-left after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC46B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Cart icon action (+ mobile menu toggle) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Səbəti aç (${cartCount} məhsul)`}
            className="relative flex items-center gap-2 px-3 py-2 rounded-full text-[#F3E9DC] hover:bg-[#F3E9DC]/10 transition-colors whitespace-nowrap shrink-0 min-h-[44px] min-w-[44px] justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC46B]"
          >
            <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.6} />
            {cartCount > 0 && (
              <span className="text-[12px] font-semibold tabular-nums leading-none text-[#17110D] bg-[#FFC46B] min-w-[20px] h-[20px] px-1.5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Menyunu bağla' : 'Menyunu aç'}
            aria-expanded={mobileOpen}
            className="md:hidden flex items-center justify-center w-[44px] h-[44px] rounded-full text-[#F3E9DC] hover:bg-[#F3E9DC]/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobil menyu"
          className="md:hidden bg-[#17110D]/98 backdrop-blur-lg border-b border-[#F3E9DC]/12 px-6 py-5 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-3 text-[16px] text-[#F3E9DC]/90 hover:text-[#FFC46B] border-b border-[#F3E9DC]/8 last:border-b-0 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
