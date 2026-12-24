import { useCallback, useEffect, useMemo, useState } from 'react';
import { Lightbulb, LightbulbOff } from 'lucide-react';
import { CUSTOM_LAMP_BASE_IMAGE, LAMPS, type LampProduct } from './data/lamps';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { ProductCollection } from './components/ProductCollection';
import { CustomLampStudio } from './components/CustomLampStudio';
import { CraftTimeline } from './components/CraftTimeline';
import { ReviewsSection } from './components/ReviewsSection';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { Footer } from './components/Footer';

const CART_STORAGE_KEY = 'masaustu_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [lightsOn, setLightsOn] = useState(true);
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const heroLamps = useMemo(
    () => LAMPS.filter((lamp) => lamp.featuredInHero),
    []
  );

  // Sync room lighting state to root HTML attribute for smooth CSS transitions
  useEffect(() => {
    document.documentElement.dataset.lights = lightsOn ? 'on' : 'off';
  }, [lightsOn]);

  // Persist cart in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  // Auto-dismiss add-to-cart toast
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const totalCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const addLampToCart = useCallback((lamp: LampProduct, openDrawer = false) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === lamp.id);
      if (existing) {
        return prev.map((i) =>
          i.id === lamp.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: lamp.id,
          name: lamp.name,
          subtitle: lamp.subtitle,
          priceAzn: lamp.priceAzn,
          quantity: 1,
          image: lamp.image,
          paintedOverlayId: lamp.paintedOverlayId,
        },
      ];
    });
    if (openDrawer) {
      setCartOpen(true);
    } else {
      setToastMessage(`“${lamp.name}” səbətə əlavə olundu`);
    }
  }, []);

  const addCustomLampToCart = useCallback((label: string, previewDataUrl?: string) => {
    const id = `custom-${label.toLowerCase().replace(/[^a-z0-9əğıöüşç]+/gi, '-')}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing) {
        return prev.map((i) =>
          i.id === id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id,
          name: 'Fərdi gil lampa',
          subtitle: label,
          priceAzn: 180,
          quantity: 1,
          image: previewDataUrl || CUSTOM_LAMP_BASE_IMAGE,
        },
      ];
    });
    setCartOpen(true);
  }, []);

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleLights = useCallback(() => {
    setLightsOn((prev) => !prev);
  }, []);

  return (
    <div className="min-h-[100svh] relative clay-grain">
      {/* Subtle fixed shadow vignette when room lights are turned off */}
      <div className="room-darkness-veil" aria-hidden="true" />

      <Header cartCount={totalCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        <HeroSlider
          lamps={heroLamps}
          lightsOn={lightsOn}
          onToggleLights={toggleLights}
          onOrderLamp={(lamp) => addLampToCart(lamp, true)}
        />

        <ProductCollection
          lamps={LAMPS}
          lightsOn={lightsOn}
          onAddToCart={(lamp) => addLampToCart(lamp, false)}
        />

        <CustomLampStudio
          lightsOn={lightsOn}
          onAddCustomToCart={addCustomLampToCart}
        />

        <CraftTimeline lightsOn={lightsOn} />

        <ReviewsSection />
      </main>

      <Footer />

      {/* Quiet corner room-lights switch when scrolled past hero (small pill so mobile sticky cap < 15%) */}
      {!lightsOn && (
        <button
          type="button"
          onClick={toggleLights}
          aria-label="İşığı yandır"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FFC46B] text-[#17110D] text-[13px] font-medium shadow-[0_0_28px_rgba(255,196,107,0.55)] cursor-pointer transition-transform hover:scale-105 min-h-[44px]"
        >
          <Lightbulb className="w-4 h-4" strokeWidth={2} />
          <span>İşığı yandır</span>
        </button>
      )}
      {lightsOn && (
        <button
          type="button"
          onClick={toggleLights}
          aria-label="İşığı söndür"
          className="fixed bottom-5 right-5 z-40 hidden sm:flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#211812]/88 hover:bg-[#2A1F17] backdrop-blur-md text-[#F3E9DC]/90 border border-[#F3E9DC]/16 hover:border-[#FFC46B]/55 text-[12.5px] font-medium shadow-[0_10px_26px_rgba(0,0,0,0.45)] cursor-pointer transition-colors min-h-[42px]"
        >
          <LightbulbOff className="w-4 h-4 text-[#FFC46B]" strokeWidth={1.7} />
          <span>İşığı söndür</span>
        </button>
      )}

      {/* Subtle add-to-cart confirmation toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 px-5 py-3 rounded-[6px] bg-[#241A13] border border-[#FFC46B]/40 text-[#F3E9DC] text-[13.5px] shadow-[0_16px_42px_rgba(0,0,0,0.72)] whitespace-nowrap max-w-[92vw]"
        >
          <span className="truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="text-[#FFC46B] hover:underline font-medium shrink-0 cursor-pointer"
          >
            Səbətə bax
          </button>
        </div>
      )}

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
