import { useRef, useState } from 'react';
import { Lightbulb, MessageCircle, RotateCcw, ShoppingBag, Upload } from 'lucide-react';
import {
  BRAND_CONTACT,
  CUSTOM_LAMP_BASE_IMAGE,
  CUSTOM_MOTIF_PRESETS,
  type PaintedOverlayId,
} from '../data/lamps';
import { PaintedMotifSvg } from './LampArtwork';

interface CustomLampStudioProps {
  lightsOn: boolean;
  onAddCustomToCart: (label: string, previewDataUrl?: string) => void;
}

export function CustomLampStudio({
  lightsOn,
  onAddCustomToCart,
}: CustomLampStudioProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [uploadedName, setUploadedName] = useState<string>('');
  const [activePreset, setActivePreset] = useState<PaintedOverlayId>('payiz-bagcasi');
  const [zoom, setZoom] = useState(1);
  const [offsetY, setOffsetY] = useState(0);
  const [opacity, setOpacity] = useState(0.88);
  const [previewLightOn, setPreviewLightOn] = useState(true);
  const [customerNote, setCustomerNote] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [baseImgError, setBaseImgError] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Zəhmət olmasa yalnız şəkil faylı (JPG, PNG, WebP) seçin.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setUploadError('Şəkil həcmi 10 MB-dan çox olmamalıdır.');
      return;
    }
    setUploadError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedUrl(reader.result);
        setUploadedName(file.name.replace(/\.[^.]+$/, ''));
        setZoom(1);
        setOffsetY(0);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const handleReset = () => {
    setUploadedUrl(null);
    setUploadedName('');
    setActivePreset('payiz-bagcasi');
    setZoom(1);
    setOffsetY(0);
    setOpacity(0.88);
    setUploadError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const activePresetMeta = CUSTOM_MOTIF_PRESETS.find((p) => p.id === activePreset);
  const designLabel = uploadedUrl
    ? `Fərdi rəsm (${uploadedName || 'yüklənmiş şəkil'})`
    : `Fərdi eskiz (${activePresetMeta?.label ?? 'Seçim'})`;

  const whatsappMessage = encodeURIComponent(
    `Salam MasaÜstü! Fərdi rəsmli gil lampa sifariş etmək istəyirəm.\nSeçim: ${designLabel}${
      customerNote.trim() ? `\nQeyd: ${customerNote.trim()}` : ''
    }\nRəsmimi WhatsApp-da göndərəcəyəm.`
  );
  const whatsappUrl = `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${whatsappMessage}`;

  const lampGlowActive = previewLightOn || !lightsOn;

  return (
    <section
      id="oz-resmin"
      className="relative py-20 sm:py-28 border-t border-[#F3E9DC]/10"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          {/* LEFT: Blank real clay lamp with live curved overlay */}
          <div className="relative lamp-luminous flex items-center justify-center rounded-[8px] bg-[#130D09] p-6 sm:p-10 min-h-[430px] overflow-hidden border border-[#F3E9DC]/10">
            {/* Soft adaptive lamp halo behind the blank clay vessel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] rounded-full blur-[80px] transition-opacity duration-700"
              style={{
                background: 'radial-gradient(circle, rgba(255,196,107,0.42), rgba(196,102,58,0.22) 55%, transparent 78%)',
                opacity: lampGlowActive ? (!lightsOn ? 0.95 : 0.62) : 0.08,
              }}
            />

            <div className="relative w-full max-w-[380px] aspect-[3/4] rounded-[6px] overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.7)]">
              {!baseImgError ? (
                <img
                  src={CUSTOM_LAMP_BASE_IMAGE}
                  alt="Üzərinə öz rəsminiz tətbiq olunan boş əl işi gil lampa"
                  referrerPolicy="no-referrer"
                  onError={() => setBaseImgError(true)}
                  className="w-full h-full object-cover object-center transition-all duration-500"
                  style={{
                    filter: lampGlowActive
                      ? !lightsOn
                        ? 'brightness(1.2) contrast(1.04)'
                        : 'brightness(1.02)'
                      : 'brightness(0.68) contrast(0.95)',
                  }}
                />
              ) : (
                <div className="w-full h-full bg-[#241A14] flex items-center justify-center text-[#B9A896] text-sm">
                  Lampa nümunəsi
                </div>
              )}

              {/* Curved clay shade artwork projection zone */}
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
                <div
                  className="w-full h-full mix-blend-multiply transition-opacity duration-200"
                  style={{
                    opacity,
                    transform: `translateY(${offsetY}%) scale(${zoom})`,
                  }}
                >
                  {uploadedUrl ? (
                    <img
                      src={uploadedUrl}
                      alt="Yüklənmiş rəsmin ilkin baxışı"
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <PaintedMotifSvg motifId={activePreset} />
                  )}
                </div>

                {/* Inner warm filament illumination radiating through the painted clay */}
                <div
                  className="absolute inset-0 mix-blend-screen transition-opacity duration-500"
                  style={{
                    opacity: lampGlowActive ? (!lightsOn ? 0.42 : 0.24) : 0,
                    background:
                      'radial-gradient(ellipse 70% 60% at 50% 44%, rgba(255,204,120,0.9), transparent 78%)',
                  }}
                />

                {/* Realistic cylindrical edge shadow wrap */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(14,9,5,0.52) 0%, rgba(14,9,5,0.08) 18%, rgba(255,222,172,0.16) 50%, rgba(14,9,5,0.1) 82%, rgba(14,9,5,0.56) 100%)',
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(255,212,138,0.22) 0%, transparent 15%, transparent 88%, rgba(12,7,4,0.42) 100%)',
                  }}
                />
              </div>

              {/* Quiet light switch inside preview corner */}
              <button
                type="button"
                onClick={() => setPreviewLightOn((prev) => !prev)}
                aria-pressed={previewLightOn}
                className="absolute bottom-3.5 right-3.5 flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#17110D]/82 hover:bg-[#17110D] text-[12px] text-[#F3E9DC] border border-[#F3E9DC]/18 transition-colors cursor-pointer min-h-[38px]"
              >
                <Lightbulb
                  className={`w-3.5 h-3.5 ${lampGlowActive ? 'text-[#FFC46B]' : 'text-[#B9A896]'}`}
                  strokeWidth={1.8}
                />
                <span>{lampGlowActive ? 'İşıq açıqdır' : 'İşığı yandır'}</span>
              </button>
            </div>
          </div>

          {/* RIGHT: Upload controls, sample motifs, sliders, and WhatsApp order */}
          <div className="flex flex-col justify-between gap-7 ambient-fade">
            <div>
              <p className="text-[12px] tracking-[0.08em] text-[#FFC46B]/85 mb-2">
                Fərdi atelye
              </p>
              <h2
                className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15] font-medium text-[#F3E9DC] mb-4"
                style={{ textWrap: 'balance' }}
              >
                Öz rəsmini lampada gör
              </h2>
              <p className="text-[15px] leading-[1.68] text-[#B9A896] max-w-[48ch] mb-6">
                İstənilən rəsmi, ailə fotosunu və ya eskizi yükləyin — gil lampanın üzərində necə görünəcəyini dərhal izləyin. Sonra bəyəndiyiniz görünüşü rəssamımıza göndərin.
              </p>

              {/* Upload Dropzone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                className={`group rounded-[6px] border border-dashed px-5 py-5 flex items-center gap-4 cursor-pointer transition-colors ${
                  isDragging
                    ? 'border-[#FFC46B] bg-[#FFC46B]/10'
                    : 'border-[#F3E9DC]/24 hover:border-[#C4663A] bg-[#211812]/55'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
                <div className="w-11 h-11 rounded-full bg-[#C4663A]/20 flex items-center justify-center text-[#FFC46B] shrink-0">
                  <Upload className="w-5 h-5" strokeWidth={1.7} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-medium text-[#F3E9DC] truncate">
                    {uploadedUrl
                      ? `Yükləndi: ${uploadedName || 'Şəkil'}`
                      : 'Şəkil yükləyin və ya bura sürüşdürün'}
                  </p>
                  <p className="text-[12.5px] text-[#B9A896]">
                    JPG, PNG və ya WebP · Yalnız cihazınızda ilkin baxış üçün işlənir
                  </p>
                </div>
                {uploadedUrl && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleReset();
                    }}
                    aria-label="İlkin vəziyyətə qaytar"
                    className="p-2 text-[#B9A896] hover:text-[#F3E9DC] cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
              </div>

              {uploadError && (
                <p className="mt-2 text-[12.5px] text-[#FF9B71]" role="alert">
                  {uploadError}
                </p>
              )}

              {/* Quick sample presets */}
              <div className="mt-5">
                <p className="text-[12px] text-[#B9A896] mb-2.5">
                  Və ya hazır nümunə eskizlə sınayın:
                </p>
                <div className="flex flex-wrap gap-2">
                  {CUSTOM_MOTIF_PRESETS.map((preset) => {
                    const selected = !uploadedUrl && activePreset === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setUploadedUrl(null);
                          setUploadedName('');
                          setActivePreset(preset.id);
                        }}
                        className={`px-3.5 py-2 rounded-[4px] text-[13px] border transition-colors cursor-pointer min-h-[40px] ${
                          selected
                            ? 'bg-[#C4663A]/20 border-[#FFC46B]/70 text-[#F3E9DC]'
                            : 'border-[#F3E9DC]/14 text-[#B9A896] hover:text-[#F3E9DC] hover:border-[#F3E9DC]/30'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Minimal Adjustment Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-6 pt-5 border-t border-[#F3E9DC]/12">
                <label className="flex flex-col gap-2 text-[12.5px] text-[#B9A896]">
                  <span className="flex justify-between">
                    <span>Ölçü</span>
                    <span className="tabular-nums text-[#F3E9DC]/85">{Math.round(zoom * 100)}%</span>
                  </span>
                  <input
                    type="range"
                    min={0.75}
                    max={1.85}
                    step={0.05}
                    value={zoom}
                    onChange={(e) => setZoom(Number(e.target.value))}
                    className="studio-slider w-full"
                  />
                </label>

                <label className="flex flex-col gap-2 text-[12.5px] text-[#B9A896]">
                  <span className="flex justify-between">
                    <span>Şaquli mövqe</span>
                    <span className="tabular-nums text-[#F3E9DC]/85">{offsetY}%</span>
                  </span>
                  <input
                    type="range"
                    min={-30}
                    max={30}
                    step={1}
                    value={offsetY}
                    onChange={(e) => setOffsetY(Number(e.target.value))}
                    className="studio-slider w-full"
                  />
                </label>

                <label className="flex flex-col gap-2 text-[12.5px] text-[#B9A896]">
                  <span className="flex justify-between">
                    <span>Boya sıxlığı</span>
                    <span className="tabular-nums text-[#F3E9DC]/85">{Math.round(opacity * 100)}%</span>
                  </span>
                  <input
                    type="range"
                    min={0.35}
                    max={1}
                    step={0.05}
                    value={opacity}
                    onChange={(e) => setOpacity(Number(e.target.value))}
                    className="studio-slider w-full"
                  />
                </label>
              </div>

              {/* Optional note */}
              <div className="mt-5">
                <label htmlFor="custom-note" className="block text-[12px] text-[#B9A896] mb-1.5">
                  Rəssama qısa qeyd (istəyə bağlı)
                </label>
                <input
                  id="custom-note"
                  type="text"
                  value={customerNote}
                  onChange={(e) => setCustomerNote(e.target.value)}
                  placeholder="Məs: Ad günü hədiyyəsi, arxa hissəyə tarix yazılsın"
                  className="w-full px-3.5 py-2.5 bg-[#211812] border border-[#F3E9DC]/16 focus:border-[#FFC46B]/70 rounded-[4px] text-[14px] text-[#F3E9DC] placeholder:text-[#B9A896]/55 outline-none transition-colors"
                />
              </div>
            </div>

            {/* Action buttons */}
            <div className="space-y-2.5 pt-2">
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#C4663A] hover:bg-[#D47548] text-[#F3E9DC] text-[14px] font-medium rounded-[4px] transition-colors min-h-[46px] whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.8} />
                  <span>WhatsApp ilə sifariş et</span>
                </a>
                <button
                  type="button"
                  onClick={() => onAddCustomToCart(designLabel, uploadedUrl ?? undefined)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-[#F3E9DC]/22 hover:border-[#FFC46B]/70 text-[#F3E9DC] text-[14px] font-medium rounded-[4px] transition-colors cursor-pointer min-h-[46px] whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4" strokeWidth={1.7} />
                  <span>Səbətə at (180 ₼)</span>
                </button>
              </div>
              <p className="text-[12px] text-[#B9A896]">
                WhatsApp nömrəsi ({BRAND_CONTACT.phoneDisplay}) və fərdi qiymət (180 ₼) nümunə olaraq göstərilmişdir.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
