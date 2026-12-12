export type ProductCategory = 'cases' | 'protectors' | 'cables';

export type ProductVisualKind =
  | 'case-magsafe'
  | 'case-clear'
  | 'case-leather'
  | 'protector-ceramic'
  | 'protector-privacy'
  | 'protector-camera'
  | 'cable-gan'
  | 'cable-braided'
  | 'cable-car';

export interface ProductItem {
  id: string;
  category: ProductCategory;
  name: string;
  subtitle: string;
  compatibility: string;
  price: string;
  currency: 'د.ع' | '$';
  availability: string;
  imageUrl?: string;
  visualKind?: ProductVisualKind;
}

export interface RepairService {
  id: string;
  indexLabel: string;
  title: string;
  description: string;
  duration: string;
  warranty: string;
  supportedDevices: string;
}

export interface ShopConfig {
  shopName: string;
  phoneDisplay: string;
  whatsappNumber: string;
  address: string;
  workingHours: string;
}

export const HERO_IMAGE_URL = '/src/assets/images/hero_mobile_showcase_1797088080909.jpg';
export const REPAIR_IMAGE_URL = '/src/assets/images/repair_workshop_precision_1797088082967.jpg';

export const DEFAULT_SHOP_CONFIG: ShopConfig = {
  shopName: 'Smart Phone',
  phoneDisplay: '0750 855 9167',
  whatsappNumber: '9647508559167',
  address: 'سۆران — ناو بازاڕ، بەرامبەر فلکەی گەورەی بازاڕ',
  workingHours: 'هەموو ڕۆژێک کاتژمێر ٩:٠٠ بەیانی تاکو ١٢:٠٠ شەو',
};

export const CATEGORY_META: Record<
  ProductCategory,
  {
    id: ProductCategory;
    sectionNumber: string;
    title: string;
    shortTitle: string;
    subtitle: string;
  }
> = {
  cases: {
    id: 'cases',
    sectionNumber: '01',
    title: 'بەشی کەڤەری مۆبایل',
    shortTitle: 'کەڤەر',
    subtitle: 'کەڤەری ماگسەیف، سیلیکۆنی ئۆرجیناڵ، شەفاف و دژە کەوتن بۆ پاراستنی تەواوی مۆبایلەکەت.',
  },
  protectors: {
    id: 'protectors',
    sectionNumber: '02',
    title: 'بەشی دژە شکان و پارێزەری شاشە',
    shortTitle: 'دژە شکان',
    subtitle: 'جامی دژە شکان (Tempered Glass)، دژە جاسووس (Privacy) و پارێزەری لێنزی کامێرا.',
  },
  cables: {
    id: 'cables',
    sectionNumber: '03',
    title: 'بەشی کێبڵ و شاحینە',
    shortTitle: 'کێبڵ و شاحینە',
    subtitle: 'کێبڵی خێرا و ئەسڵی Type-C و Lightning لەگەڵ ئەداپتەری شاحینەی خێرای GaN.',
  },
};

export const DEFAULT_PRODUCTS: ProductItem[] = [
  // 01. Cases (کەڤەر)
  {
    id: 'case-1',
    category: 'cases',
    name: 'کەڤەری ماگسەیف مات (MagSafe Matte)',
    subtitle: 'پۆشاکی نەرم لە ناوەوە لەگەڵ موگناتیسی بەهێز بۆ شاحینەی بێ‌تەل',
    compatibility: 'iPhone 13 / 14 / 15 / 16 Pro Max',
    price: '15,000',
    currency: 'د.ع',
    availability: 'بەردەستە',
    imageUrl: '/src/assets/images/product_phone_case_1797088080876.jpg',
    visualKind: 'case-magsafe',
  },
  {
    id: 'case-2',
    category: 'cases',
    name: 'کەڤەری شەفافی دژە زەردبوون',
    subtitle: 'قەراغی پتەوی دژە زەربە لەگەڵ پاراستنی بەرزکراوەی کامێرا',
    compatibility: 'iPhone و Samsung Galaxy S Series',
    price: '10,000',
    currency: 'د.ع',
    availability: 'بەردەستە',
    visualKind: 'case-clear',
  },
  {
    id: 'case-3',
    category: 'cases',
    name: 'کەڤەری چەرمی کلاسیک (Premium Leather)',
    subtitle: 'دیزاینی باریک و تەخت، دەستلێدانی نەرم و دوگمەی کانزایی',
    compatibility: 'هەموو مۆدێلە نوێیەکان',
    price: '20,000',
    currency: 'د.ع',
    availability: 'بەردەستە',
    visualKind: 'case-leather',
  },

  // 02. Screen Protectors (دژە شکان)
  {
    id: 'prot-1',
    category: 'protectors',
    name: 'دژە شکانی جامی ئۆرجیناڵ 9H',
    subtitle: 'ڕوونی تەواو ١٠٠٪ لەگەڵ چینی دژە پەنجەمۆر و لێواری کێشراو',
    compatibility: 'iPhone / Samsung / Xiaomi',
    price: '10,000',
    currency: 'د.ع',
    availability: 'لێدانی بێ‌بەرامبەر لە دوکان',
    imageUrl: '/src/assets/images/product_screen_protector_1797088081149.jpg',
    visualKind: 'protector-ceramic',
  },
  {
    id: 'prot-2',
    category: 'protectors',
    name: 'دژە شکانی پرایڤەسی (دژە تەماشاکردن)',
    subtitle: 'پاراستنی نهێنی شاشە لە گۆشەی تەنیشتەکانەوە بەبێ تێکدانی ڕووناکی',
    compatibility: 'هەموو مۆدێلەکانی iPhone و Samsung',
    price: '12,000',
    currency: 'د.ع',
    availability: 'بەردەستە',
    visualKind: 'protector-privacy',
  },
  {
    id: 'prot-3',
    category: 'protectors',
    name: 'پارێزەری ئەلقەی لێنزی کامێرا (Sapphire)',
    subtitle: 'شووشەی یاقووتی دژە ڕووشان بەبێ هیچ کاریگەری لەسەر کوالێتی وێنە',
    compatibility: 'iPhone Pro / S Ultra Series',
    price: '8,000',
    currency: 'د.ع',
    availability: 'بەردەستە',
    visualKind: 'protector-camera',
  },

  // 03. Cables & Chargers (کێبڵ و شاحینە)
  {
    id: 'cable-1',
    category: 'cables',
    name: 'شاحینەی خێرا GaN 65W + کێبڵی نایلۆنی',
    subtitle: 'تەکنەلۆژیای GaN بۆ شەحنکردنەوەی خێرا و سارد بە گەرەنتی تەواو',
    compatibility: 'USB-C PD · iPhone 15/16 و Android و iPad',
    price: '25,000',
    currency: 'د.ع',
    availability: 'گەرەنتی ٦ مانگ',
    imageUrl: '/src/assets/images/product_cable_charger_1797088080638.jpg',
    visualKind: 'cable-gan',
  },
  {
    id: 'cable-2',
    category: 'cables',
    name: 'کێبڵی بڕەیددی ئەسڵی Type-C بۆ Lightning / C',
    subtitle: 'بەرگەگرتنی زیاتر لە ٢٠,٠٠٠ چەمانەوە لەگەڵ گواستنەوەی خێرای داتا',
    compatibility: 'درێژی ١.٢ مەتر و ٢ مەتر',
    price: '12,000',
    currency: 'د.ع',
    availability: 'بەردەستە',
    visualKind: 'cable-braided',
  },
  {
    id: 'cable-3',
    category: 'cables',
    name: 'شاحینەی ناو سەیارە Dual USB-C 45W',
    subtitle: 'بۆ شەحنکردنەوەی دوو مۆبایل لە هەمان کاتدا بە خێرایی Super Fast',
    compatibility: 'هەموو جۆرە ئۆتۆمبێل و مۆبایلێک',
    price: '18,000',
    currency: 'د.ع',
    availability: 'بەردەستە',
    visualKind: 'cable-car',
  },
];

export const REPAIR_SERVICES: RepairService[] = [
  {
    id: 'screen-replacement',
    indexLabel: '01',
    title: 'شاشە گۆڕین (گۆڕینی شاشە)',
    description:
      'گۆڕینی شاشەی شکاو یان تێکچوو بە شاشەی ئۆرجیناڵ (OLED / Super Retina) لەگەڵ گواستنەوەی True Tone و پاراستنی Face ID.',
    duration: '٣٠ — ٤٥ خولەک',
    warranty: 'گەرەنتی تاقیکردنەوە و کوالێتی',
    supportedDevices: 'iPhone · Samsung · Xiaomi · Honor',
  },
  {
    id: 'battery-replacement',
    indexLabel: '02',
    title: 'پاتری گۆڕین (گۆڕینی پاتری)',
    description:
      'دانانی پاتری ئەسڵی بە تەندروستی ١٠٠٪ (Battery Health) بۆ کۆتاییهێنان بە زوو بەتاڵبوونەوە و گەرمبوونی مۆبایل.',
    duration: '٢٠ — ٣٠ خولەک',
    warranty: 'گەرەنتی ٣ مانگ',
    supportedDevices: 'هەموو مۆدێلەکانی iPhone و Android',
  },
  {
    id: 'charging-port',
    indexLabel: '03',
    title: 'جێی شەحن گۆڕین (سۆکێتی شەحن)',
    description:
      'پاککردنەوەی قووڵ و گۆڕینی جێی شەحن (Charging Port) بە وردەکاری تەواو کاتێک مۆبایل شەحن وەرناگرێت یان خاوە.',
    duration: '٣٠ — ٦٠ خولەک',
    warranty: 'گەرەنتی کارکردن',
    supportedDevices: 'Lightning · USB-C',
  },
  {
    id: 'accounts-setup',
    indexLabel: '04',
    title: 'دانانی Apple ID و Gmail',
    description:
      'دروستکردنی هەژماری فەرمی Apple ID و Gmail بە ناوی خۆتەوە، ڕێکخستنی iCloud، گواستنەوەی داتا و فۆرماتکردنی بێ‌کێشە.',
    duration: '١٥ خولەک',
    warranty: 'پاراستنی تەواوی زانیاری کەسی',
    supportedDevices: 'iOS · Android · iPadOS',
  },
];

export function normalizeWhatsAppDigits(rawInput: string): string {
  const digits = rawInput.replace(/\D/g, '');
  if (!digits) return '9647501234567';
  if (digits.startsWith('00')) return digits.slice(2);
  if (digits.startsWith('07') && digits.length === 11) {
    return `964${digits.slice(1)}`;
  }
  if (digits.startsWith('7') && digits.length === 10) {
    return `964${digits}`;
  }
  return digits;
}

export function buildWhatsAppUrl(rawPhone: string, message?: string): string {
  const normalized = normalizeWhatsAppDigits(rawPhone);
  if (!message) {
    return `https://wa.me/${normalized}`;
  }
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}
