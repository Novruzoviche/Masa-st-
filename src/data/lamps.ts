export type PaintedOverlayId =
  | 'abseron-kuleyi'
  | 'baki-eyvani'
  | 'qobustan-izleri'
  | 'payiz-bagcasi'
  | 'gece-lalesi';

export interface LampProduct {
  id: string;
  name: string;
  subtitle: string;
  priceAzn: number; // Nümunə qiymət
  isSamplePrice?: boolean;
  storyTitle: string;
  storyLines: string[];
  shortDescription: string;
  paintingInfo: string;
  dimensions: string;
  craftDuration: string;
  glowColor: string;
  secondaryGlow: string;
  image: string;
  paintedOverlayId?: PaintedOverlayId;
  featuredInHero?: boolean;
  seriesLabel: string;
}

export interface CraftStep {
  number: string;
  title: string;
  detail: string;
  duration: string;
}

export interface SampleReview {
  id: string;
  name: string;
  city: string;
  lampBought: string;
  quote: string;
  rating: number;
}

export interface CustomMotifPreset {
  id: PaintedOverlayId;
  label: string;
  note: string;
  accent: string;
}

// Blank matte clay studio photograph used for custom artwork preview and painted edition series
export const CUSTOM_LAMP_BASE_IMAGE = '/src/assets/images/lamp_bos_gil_1798098426079.jpg';

// Nümunə əlaqə məlumatları (real nömrə və hesablarla əvəz edin)
export const BRAND_CONTACT = {
  brandName: 'MasaÜstü',
  phoneDisplay: '+994 50 000 00 00',
  phoneNote: 'nümunə nömrə',
  whatsappNumber: '994500000000',
  instagramHandle: '@masaustu.az',
  instagramUrl: 'https://instagram.com',
  email: 'salam@masaustu.az',
  workshopCity: 'Bakı, İçərişəhər yaxınlığı (nümunə ünvan)',
};

/**
 * Bütün məhsul məlumatları tək massivdə saxlanılır.
 * Şəkil yollarını, qiymətləri və mətnləri buradan asanlıqla dəyişə bilərsiniz.
 */
export const LAMPS: LampProduct[] = [
  {
    id: 'buta-gece',
    name: 'Buta Gecəsi',
    subtitle: 'Lacivərd səma və qızılı buta',
    priceAzn: 185,
    isSamplePrice: true,
    featuredInHero: true,
    seriesLabel: 'Miras seriyası',
    storyTitle: 'Sükutun qızılı nəfəsi',
    storyLines: [
      'Gecənin tünd lacivərd pərdəsi arxasında',
      'hər bir buta od kimi közərib yol göstərir.',
      'Köhnə xalçalardan qopub gilə köçən bu naxış,',
      'axşam otağınıza zamanın isti səsini gətirir.',
    ],
    shortDescription: 'Tünd lacivərd fonda əl ilə çəkilmiş qızılı buta ornamentləri və ulduz zərrələri.',
    paintingInfo: 'Mineral piqment və qızılı kontur boyası',
    dimensions: '34 sm × 16 sm',
    craftDuration: '7–9 iş günü',
    glowColor: 'rgba(255, 196, 107, 0.42)',
    secondaryGlow: 'rgba(56, 78, 138, 0.34)',
    image: '/src/assets/images/lamp_buta_gece_1798098423104.jpg',
  },
  {
    id: 'xezer-dalga',
    name: 'Xəzər Dalğası',
    subtitle: 'Firuzəyi axşam və mis ay',
    priceAzn: 175,
    isSamplePrice: true,
    featuredInHero: true,
    seriesLabel: 'Sahil seriyası',
    storyTitle: 'Ayın suda yazdığı məktub',
    storyLines: [
      'Bakı sahilinə axşamın sərinliyi enəndə',
      'ay işığı dalğaların qabırğasında mis rəngə boyanır.',
      'Gilin üstündə donub qalan bu firuzəyi axın,',
      'otaqda dənizin uzaq pıçıltısını oyadır.',
    ],
    shortDescription: 'Xəzərin alatoran dalğaları və su üzərində sınan mis rəngli ay əksi.',
    paintingInfo: 'Əl ilə qat-qat çəkilmiş firuzəyi və mis şir',
    dimensions: '31 sm × 15 sm',
    craftDuration: '6–8 iş günü',
    glowColor: 'rgba(255, 206, 130, 0.40)',
    secondaryGlow: 'rgba(42, 128, 138, 0.38)',
    image: '/src/assets/images/lamp_xezer_dalga_1798098424924.jpg',
  },
  {
    id: 'nar-bagi',
    name: 'Nar Bağı',
    subtitle: 'Qırmızı nar və zeytun yarpaqları',
    priceAzn: 195,
    isSamplePrice: true,
    featuredInHero: true,
    seriesLabel: 'Bərəkət seriyası',
    storyTitle: 'Süfrəyə düşən payız istisi',
    storyLines: [
      'Hər dənəsində günəşin bir damlasını saxlayan nar,',
      'isti oxra gil üzərində şeir kimi açılır.',
      'Lampa yananda yarpaqların kölgəsi divara düşür,',
      'evə kənd həyətinin doğma axşamını çağırır.',
    ],
    shortDescription: 'İsti bal rəngli abajurda qırmızı nar budaqları və tünd zeytun yarpaqları.',
    paintingInfo: 'Qalın fırça toxunuşlu akril-keramika boya',
    dimensions: '38 sm × 24 sm',
    craftDuration: '8–10 iş günü',
    glowColor: 'rgba(255, 178, 86, 0.46)',
    secondaryGlow: 'rgba(176, 54, 48, 0.34)',
    image: '/src/assets/images/lamp_nar_bagi_1798098425497.jpg',
  },
  {
    id: 'susa-daglari',
    name: 'Şuşa Dağları',
    subtitle: 'Dumanlı zirvələr və dan yeri',
    priceAzn: 210,
    isSamplePrice: true,
    featuredInHero: true,
    seriesLabel: 'Mənzərə seriyası',
    storyTitle: 'Duman içindən doğan səhər',
    storyLines: [
      'Zirvələr bir-birinin arxasında bənövşəyi sükuta dalır,',
      'üfüqdəki qızılı işıq hələ təzə oyanır.',
      'Torpaqdan yoğrulmuş bu gövdədə dağların havası,',
      'hər baxışda ürəyə rahatlıq verən bir ümid var.',
    ],
    shortDescription: 'Çoxqatlı dumanlı dağ siluetləri, yaşıl yamaclar və yumşaq qızılı səhər.',
    paintingInfo: 'Mat mineral qatmanlar və duman effekti',
    dimensions: '42 sm × 22 sm',
    craftDuration: '9–12 iş günü',
    glowColor: 'rgba(255, 208, 146, 0.42)',
    secondaryGlow: 'rgba(116, 134, 148, 0.34)',
    image: '/src/assets/images/lamp_susa_daglari_1798098423843.jpg',
  },
  {
    id: 'ulduz-karvan',
    name: 'Ulduz Karvanı',
    subtitle: 'Səhra təpələri və bürc xəritəsi',
    priceAzn: 190,
    isSamplePrice: true,
    featuredInHero: true,
    seriesLabel: 'Səyahət seriyası',
    storyTitle: 'Köhnə yolların bələdçi ulduzları',
    storyLines: [
      'Qızmar gündüzün tozu yatıb səhra sərinləşəndə',
      'karvanın addımları ulduzların qızıl xətti ilə ölçülür.',
      'Kətan abajurdan süzülən bal rəngli işıq,',
      'hər axşamı uzaq nağıllara açılan bir pəncərəyə çevirir.',
    ],
    shortDescription: 'Qum təpələri, gecə karvanı silueti və qızılı bürc xətləri olan gil gövdə.',
    paintingInfo: 'Oyma tekstura və qızılı incə fırça işi',
    dimensions: '44 sm × 23 sm',
    craftDuration: '8–10 iş günü',
    glowColor: 'rgba(255, 192, 102, 0.46)',
    secondaryGlow: 'rgba(196, 102, 58, 0.34)',
    image: '/src/assets/images/lamp_ulduz_karvan_1798098426966.jpg',
  },
  {
    id: 'abseron-kuleyi',
    name: 'Abşeron Küləyi',
    subtitle: 'Qızılı qum və zərif xətlər',
    priceAzn: 145,
    isSamplePrice: true,
    seriesLabel: 'Sahil seriyası',
    storyTitle: 'Küləyin qumda buraxdığı imza',
    storyLines: [
      'Xəzərdən əsən xəzri qum təpələrini hər gün yenidən çəkir.',
      'Mat gil səthdə qızılı-palıdı zolaqlar birləşərək',
      'sakit axşamda təbiətin dinamik ritmini qoruyur.',
    ],
    shortDescription: 'Silindrik gil gövdədə küləyin qum izlərini xatırladan dalğalı xətlər.',
    paintingInfo: 'Təbii oxra və tünd kəhrəba fırça izi (nümunə eskiz)',
    dimensions: '30 sm × 14 sm',
    craftDuration: '5–7 iş günü',
    glowColor: 'rgba(255, 196, 112, 0.40)',
    secondaryGlow: 'rgba(182, 116, 62, 0.30)',
    image: CUSTOM_LAMP_BASE_IMAGE,
    paintedOverlayId: 'abseron-kuleyi',
  },
  {
    id: 'baki-eyvani',
    name: 'Bakı Eyvanı',
    subtitle: 'Köhnə şəbəkə və isti pəncərə',
    priceAzn: 165,
    isSamplePrice: true,
    seriesLabel: 'Miras seriyası',
    storyTitle: 'Daş küçələrin qızılı işığı',
    storyLines: [
      'İçərişəhərin dar tinlərində taxta eyvanlar',
      'hər axşam isti bir pəncərə işığı ilə canlanır.',
      'Bu həndəsi naxış həmin axşamların səssiz şahididir.',
    ],
    shortDescription: 'Qədim Bakı tağları və şəbəkə həndəsi xətləri ilə bəzədilmiş gil lampa.',
    paintingInfo: 'Kömür qara və mis-qızılı kontur (nümunə eskiz)',
    dimensions: '30 sm × 14 sm',
    craftDuration: '6–8 iş günü',
    glowColor: 'rgba(255, 190, 98, 0.42)',
    secondaryGlow: 'rgba(146, 74, 48, 0.30)',
    image: CUSTOM_LAMP_BASE_IMAGE,
    paintedOverlayId: 'baki-eyvani',
  },
  {
    id: 'qobustan-izleri',
    name: 'Qobustan İzləri',
    subtitle: 'Qaya rəsmləri və torpaq tonları',
    priceAzn: 160,
    isSamplePrice: true,
    seriesLabel: 'Miras seriyası',
    storyTitle: 'Minilliklərin səssiz söhbəti',
    storyLines: [
      'İnsan əli gilə və qayaya ilk dəfə toxunandan',
      'odun ətrafında toplanıb hekayələr çəkir.',
      'Hər xəttdə qədim ocağın istisi yaşayır.',
    ],
    shortDescription: 'Qobustan qaya təsvirlərindən ilhamlanmış minimalist torpaq rəngli naxış.',
    paintingInfo: 'Qəhvəyi piqment və təbii gil teksturası (nümunə eskiz)',
    dimensions: '30 sm × 14 sm',
    craftDuration: '6–7 iş günü',
    glowColor: 'rgba(244, 178, 96, 0.40)',
    secondaryGlow: 'rgba(130, 68, 42, 0.34)',
    image: CUSTOM_LAMP_BASE_IMAGE,
    paintedOverlayId: 'qobustan-izleri',
  },
  {
    id: 'payiz-bagcasi',
    name: 'Payız Bağçası',
    subtitle: 'Çinar yarpaqları və pas rəngi',
    priceAzn: 155,
    isSamplePrice: true,
    seriesLabel: 'Təbiət seriyası',
    storyTitle: 'Tökülən yarpaqların xışıltısı',
    storyLines: [
      'Oktyabr yağışından sonra çinar yarpaqları',
      'səkilərin üzərində mis xalça kimi uzanır.',
      'Bu rəsm payızın bütün yumşaqlığını masaüstünə gətirir.',
    ],
    shortDescription: 'İsti terrakota və zeytun çalarlarında payız çinar yarpaqları kompozisiyası.',
    paintingInfo: 'Akvarel effektli keramika boyası (nümunə eskiz)',
    dimensions: '30 sm × 14 sm',
    craftDuration: '5–7 iş günü',
    glowColor: 'rgba(255, 184, 92, 0.44)',
    secondaryGlow: 'rgba(196, 102, 58, 0.34)',
    image: CUSTOM_LAMP_BASE_IMAGE,
    paintedOverlayId: 'payiz-bagcasi',
  },
  {
    id: 'gece-lalesi',
    name: 'Gecə Laləsi',
    subtitle: 'Tünd fonda incə botanik rəsm',
    priceAzn: 170,
    isSamplePrice: true,
    seriesLabel: 'Təbiət seriyası',
    storyTitle: 'Alatoranda açılan tək çiçək',
    storyLines: [
      'Gün batıb dünya səssizliyə qərq olanda',
      'tək bir lalənin incə ləçəkləri lampa işığında parlayır.',
      'Sadəliyin içindəki sənət qalereyası zərifliyi.',
    ],
    shortDescription: 'Tünd yaşıl saplaqlar və qırmızı-qızılı lalə motivli əl işi rəsm.',
    paintingInfo: 'Zərif fırça işi, mat qoruyucu lak (nümunə eskiz)',
    dimensions: '30 sm × 14 sm',
    craftDuration: '6–8 iş günü',
    glowColor: 'rgba(255, 198, 120, 0.42)',
    secondaryGlow: 'rgba(154, 52, 58, 0.32)',
    image: CUSTOM_LAMP_BASE_IMAGE,
    paintedOverlayId: 'gece-lalesi',
  },
];

export const CUSTOM_MOTIF_PRESETS: CustomMotifPreset[] = [
  {
    id: 'payiz-bagcasi',
    label: 'Payız yarpaqları',
    note: 'Terrakota və zeytun tonları',
    accent: '#C4663A',
  },
  {
    id: 'abseron-kuleyi',
    label: 'Abşeron dalğaları',
    note: 'Minimalist qum və qızılı xətlər',
    accent: '#D49A56',
  },
  {
    id: 'baki-eyvani',
    label: 'Şəbəkə tağları',
    note: 'Həndəsi Bakı memarlığı',
    accent: '#9A6344',
  },
];

export const CRAFT_STEPS: CraftStep[] = [
  {
    number: '01',
    title: 'Gil',
    detail: 'Təbii terrakota və daş gili ələnir, hava qabarcıqlarından təmizlənərək yoğrulur.',
    duration: '1–2 gün',
  },
  {
    number: '02',
    title: 'Forma',
    detail: 'Dulusçu çarxında hər lampanın gövdəsi tək-tək, heç biri digərinə tam bənzəmədən formalaşır.',
    duration: '2 gün',
  },
  {
    number: '03',
    title: 'Bişirmə',
    detail: 'Kölgədə qurudulan gil 1020°C sobada bişirilərək möhkəm və nəfəs alan keramika olur.',
    duration: '24 saat',
  },
  {
    number: '04',
    title: 'Rəsm',
    detail: 'Rəssam seçdiyiniz əsəri və ya öz şəklinizi mineral boyalarla əl ilə səthə köçürür.',
    duration: '2–3 gün',
  },
  {
    number: '05',
    title: 'İşıq',
    detail: 'İsti spektrli (2700K) lampa sistemi, parça örtüklü kabel və yoxlama ilə evinizə hazır olur.',
    duration: '1 gün',
  },
];

// Müştəri rəyləri yalnız nümunə məqsədi daşıyır
export const SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: 'r1',
    name: 'Aysel Məmmədova',
    city: 'Bakı',
    lampBought: 'Buta Gecəsi',
    quote: 'Axşam otağımızda işığı söndürüb təkcə bu lampanı yandırırıq. Gilin toxunuşu və qızılı butaların parıltısı fotoşəkillərdən də gözəldir.',
    rating: 5,
  },
  {
    id: 'r2',
    name: 'Rəşad Əliyev',
    city: 'Gəncə',
    lampBought: 'Fərdi sifariş (ailə eskizi)',
    quote: 'Öz çəkdiyim eskizi yükləyib WhatsApp-la göndərdim. Eyni kompozisiyanı lampanın üzərində elə zərif işləmişdilər ki, hədiyyə hamını təsirləndirdi.',
    rating: 5,
  },
  {
    id: 'r3',
    name: 'Nigar Həsənova',
    city: 'Sumqayıt',
    lampBought: 'Xəzər Dalğası',
    quote: 'İş masasının yanında əsl sənət əsəri kimi durur. Qablaşdırması çox təhlükəsiz idi, iki günə çatdırıldı.',
    rating: 5,
  },
];
