import {useState} from 'react';
import {MessageCircle, QrCode, Smartphone, ArrowDownLeft} from 'lucide-react';
import {HERO_IMAGE_URL, ShopConfig, buildWhatsAppUrl} from '../data/shopData';

interface HeroSectionProps {
  shopConfig: ShopConfig;
}

const QUICK_SECTIONS = [
  {
    href: '#cases',
    number: '01',
    title: 'بەشی کەڤەر',
    detail: 'ماگسەیف · شەفاف · چەرم',
  },
  {
    href: '#protectors',
    number: '02',
    title: 'بەشی دژە شکان',
    detail: 'جامی 9H · پرایڤەسی · کامێرا',
  },
  {
    href: '#cables',
    number: '03',
    title: 'کێبڵ و شاحینە',
    detail: 'GaN 65W · Type-C · Lightning',
  },
  {
    href: '#repair',
    number: '04',
    title: 'چاککردنەوەی مۆبایل',
    detail: 'شاشە · پاتری · جێی شەحن · Apple ID',
  },
];

export function HeroSection({shopConfig}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  const directWhatsAppUrl = buildWhatsAppUrl(
    shopConfig.whatsappNumber || shopConfig.phoneDisplay,
    `سڵاو ${shopConfig.shopName}، پەیوەندیم پێوەکردوون بۆ پرسیار دەربارەی کاڵا و چاککردنەوە.`
  );

  const buySellWhatsAppUrl = buildWhatsAppUrl(
    shopConfig.whatsappNumber || shopConfig.phoneDisplay,
    `سڵاو ${shopConfig.shopName}، دەربارەی کڕین و فرۆشتنی مۆبایل پەیوەندیم پێوەکردوون.`
  );

  return (
    <section id="top" className="border-b border-zinc-200/80 bg-[#F7F7F5]">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:py-14">
        {/* Two-column balanced hero split */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Text Column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
                <span>{shopConfig.address}</span>
                <span aria-hidden="true">·</span>
                <span>{shopConfig.workingHours}</span>
              </div>

              <h1 className="max-w-2xl text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.2] tracking-tight text-[#141416] [text-wrap:balance]">
                ئێکسسواراتی ڕەسەن و چاککردنەوەی پڕۆفیشناڵی مۆبایل
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-zinc-600 sm:text-[17px]">
                هەموو پێداویستییەکانی مۆبایل لە یەک شوێندا: کەڤەری کوالێتی بەرز، دژە شکانی ڕەسەن،
                کێبڵ و شاحینەی خێرا، لەگەڵ بەشی تایبەتی چاککردنەوە بە دەستی وەستای شارەزا.
              </p>

              {/* Clickable Phone -> WhatsApp Primary CTA + QR secondary */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-3 rounded-xl bg-[#128C7E] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#0E7468] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E]"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>واتسئەپ:</span>
                  <span dir="ltr" className="font-mono text-base font-semibold tabular-nums">
                    {shopConfig.phoneDisplay}
                  </span>
                </a>

                <a
                  href="#qrcode"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-[#141416] transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
                >
                  <QrCode className="h-4 w-4 text-zinc-700" aria-hidden="true" />
                  <span>بارکۆدی دوکان</span>
                </a>
              </div>

              {/* Mobile Buy & Sell Callout */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3.5">
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold text-[#141416]">
                    بۆ کڕین و فرۆشتنی مۆبایل تەلەفۆن بکەن
                  </p>
                  <p className="text-xs text-zinc-500">
                    کلیک لەسەر ژمارەکە بکە بۆ گفتوگۆی ڕاستەوخۆ لە واتسئەپ
                  </p>
                </div>
                <a
                  href={buySellWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#128C7E]/30 bg-[#128C7E]/10 px-3.5 py-1.5 font-mono text-sm font-semibold text-[#0E7468] tabular-nums transition-colors hover:bg-[#128C7E] hover:text-white whitespace-nowrap shrink-0"
                >
                  {shopConfig.phoneDisplay}
                </a>
              </div>
            </div>

            <p className="mt-6 text-xs text-zinc-500">
              کلیک لەسەر ژمارەی تەلەفۆنەکە بکە بۆ پەیوەندیکردنی ڕاستەوخۆ بە واتسئەپ.
            </p>
          </div>

          {/* Media Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-zinc-200 bg-[#141416] sm:min-h-[360px]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE_URL}
                  alt="مۆبایلی پێشکەوتوو لەگەڵ کەڤەری مات و کێبڵی خێرا"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-zinc-900 to-zinc-800 p-8 text-center text-zinc-200">
                  <Smartphone className="h-12 w-12 text-zinc-400" strokeWidth={1.5} />
                  <p className="text-base font-semibold">{shopConfig.shopName}</p>
                  <p className="text-xs text-zinc-400">ئێکسسوارات و چاککردنەوەی مۆبایل</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 py-4 text-xs text-white/90">
                <span>کوالێتی ڕەسەن · خزمەتگوزاری خێرا</span>
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="font-mono tabular-nums underline underline-offset-4 hover:text-white"
                >
                  {shopConfig.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column category strip below the hero split */}
        <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-2xl border border-zinc-200 bg-white sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_SECTIONS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={`group flex items-center justify-between gap-4 p-5 transition-colors duration-150 hover:bg-zinc-50 ${
                idx < QUICK_SECTIONS.length - 1
                  ? 'border-b border-zinc-200 lg:border-b-0 lg:border-l'
                  : ''
              } ${idx === 1 ? 'sm:border-l-0 lg:border-l' : ''} ${
                idx === 0 ? 'sm:border-l' : ''
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <span>{item.number}</span>
                </div>
                <h2 className="text-base font-semibold text-[#141416] group-hover:text-[#128C7E] transition-colors">
                  {item.title}
                </h2>
                <p className="text-xs text-zinc-500">{item.detail}</p>
              </div>
              <ArrowDownLeft
                className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#128C7E]"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
