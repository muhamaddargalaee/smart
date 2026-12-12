import {MessageCircle, SlidersHorizontal} from 'lucide-react';
import {ShopConfig, buildWhatsAppUrl} from '../data/shopData';

interface FooterProps {
  shopConfig: ShopConfig;
  onOpenManager: () => void;
}

export function Footer({shopConfig, onOpenManager}: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(
    shopConfig.whatsappNumber || shopConfig.phoneDisplay,
    `سڵاو ${shopConfig.shopName}`
  );

  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[#141416]">{shopConfig.shopName}</h2>
            <p className="text-xs text-zinc-500">
              {shopConfig.address} · {shopConfig.workingHours}
            </p>
            <p className="text-xs font-medium text-zinc-700">
              بۆ کڕین و فرۆشتنی مۆبایل تەلەفۆن بکەن
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-600">
            <a href="#cases" className="hover:text-[#141416]">
              کەڤەر
            </a>
            <a href="#protectors" className="hover:text-[#141416]">
              دژە شکان
            </a>
            <a href="#cables" className="hover:text-[#141416]">
              کێبڵ و شاحینە
            </a>
            <a href="#repair" className="hover:text-[#141416]">
              چاککردنەوە
            </a>
            <a href="#qrcode" className="hover:text-[#141416]">
              بارکۆد
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#128C7E] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0E7468]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span dir="ltr" className="font-mono tabular-nums">
                {shopConfig.phoneDisplay}
              </span>
            </a>

            <button
              type="button"
              onClick={onOpenManager}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-200 px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ڕێکخستنی دوکان</span>
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-zinc-100 pt-6 text-xs text-zinc-400">
          © {new Date().getFullYear()} {shopConfig.shopName} — هەموو مافەکان پارێزراون.
        </div>
      </div>
    </footer>
  );
}
