import {useState} from 'react';
import {Menu, MessageCircle, X} from 'lucide-react';
import {ShopConfig, buildWhatsAppUrl} from '../data/shopData';

interface HeaderProps {
  shopConfig: ShopConfig;
}

const NAV_LINKS = [
  {label: 'کەڤەر', href: '#cases'},
  {label: 'دژە شکان', href: '#protectors'},
  {label: 'کێبڵ و شاحینە', href: '#cables'},
  {label: 'چاککردنەوە', href: '#repair'},
  {label: 'بارکۆد', href: '#qrcode'},
];

export function Header({shopConfig}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    shopConfig.whatsappNumber || shopConfig.phoneDisplay,
    `سڵاو ${shopConfig.shopName}، پرسیارم هەبوو دەربارەی کاڵا و خزمەتگوزارییەکان.`
  );

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-[#F7F7F5]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-[#141416] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128C7E]"
        >
          {shopConfig.shopName}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="بەشەکانی سەرەکی"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-zinc-700 transition-colors duration-150 hover:text-[#141416] hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128C7E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (Clickable Phone Number -> WhatsApp) */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            title="کلیک بکە بۆ پەیوەندی ڕاستەوخۆ لە واتسئەپ"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#128C7E] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#0E7468] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span dir="ltr" className="font-mono tabular-nums tracking-tight">
              {shopConfig.phoneDisplay}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'داخستنی مێنۆ' : 'کردنەوەی مێنۆ'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-800 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav
          aria-label="مێنۆی مۆبایل"
          className="border-t border-zinc-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
