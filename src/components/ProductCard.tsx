import {useState} from 'react';
import {MessageCircle, Smartphone} from 'lucide-react';
import {
  CATEGORY_META,
  ProductItem,
  ProductVisualKind,
  ShopConfig,
  buildWhatsAppUrl,
} from '../data/shopData';

interface ProductCardProps {
  product: ProductItem;
  shopConfig: ShopConfig;
  onSelect: (product: ProductItem) => void;
}

function ProductIllustration({kind}: {kind?: ProductVisualKind}) {
  switch (kind) {
    case 'case-clear':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#EFEFEA" />
          <g transform="translate(105, 24)">
            <rect
              x="0"
              y="0"
              width="110"
              height="192"
              rx="22"
              fill="#FFFFFF"
              fillOpacity="0.65"
              stroke="#C4C4BC"
              strokeWidth="2.5"
            />
            <rect
              x="12"
              y="12"
              width="36"
              height="36"
              rx="10"
              fill="#F8F8F6"
              stroke="#B4B4AC"
              strokeWidth="1.5"
            />
            <circle cx="23" cy="23" r="5" fill="#D4D4CD" />
            <circle cx="37" cy="36" r="5" fill="#D4D4CD" />
            <circle cx="23" cy="36" r="5" fill="#D4D4CD" />
            <circle
              cx="55"
              cy="102"
              r="24"
              fill="none"
              stroke="#D4D4CD"
              strokeWidth="4"
            />
            <line
              x1="55"
              y1="132"
              x2="55"
              y2="146"
              stroke="#D4D4CD"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        </svg>
      );
    case 'case-leather':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#EAE7E1" />
          <g transform="translate(105, 24)">
            <rect x="4" y="6" width="110" height="192" rx="22" fill="#000000" fillOpacity="0.08" />
            <rect x="0" y="0" width="110" height="192" rx="22" fill="#3B2F2A" />
            <rect
              x="3"
              y="3"
              width="104"
              height="186"
              rx="19"
              fill="none"
              stroke="#574740"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <rect x="13" y="13" width="36" height="36" rx="10" fill="#231B18" stroke="#6E5A50" strokeWidth="1.5" />
            <circle cx="55" cy="102" r="21" fill="none" stroke="#4D3E37" strokeWidth="2.5" />
          </g>
        </svg>
      );
    case 'protector-privacy':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#ECECE8" />
          <g transform="translate(96, 26)">
            <rect x="0" y="0" width="128" height="188" rx="18" fill="#18181B" />
            <rect x="7" y="7" width="114" height="174" rx="13" fill="#27272A" />
            <path d="M7 38 L121 154 L121 181 L7 181 Z" fill="#111113" fillOpacity="0.55" />
            <rect x="44" y="14" width="40" height="8" rx="4" fill="#09090B" />
            <line x1="30" y1="68" x2="98" y2="68" stroke="#52525B" strokeWidth="2" strokeLinecap="round" />
            <line x1="42" y1="84" x2="86" y2="84" stroke="#3F3F46" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'protector-camera':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#EFEFEA" />
          <g transform="translate(88, 48)">
            <rect x="0" y="0" width="144" height="144" rx="28" fill="#27272A" />
            <circle cx="46" cy="46" r="24" fill="#111113" stroke="#71717A" strokeWidth="4" />
            <circle cx="46" cy="46" r="12" fill="#1E293B" />
            <circle cx="98" cy="96" r="24" fill="#111113" stroke="#71717A" strokeWidth="4" />
            <circle cx="98" cy="96" r="12" fill="#1E293B" />
            <circle cx="46" cy="96" r="24" fill="#111113" stroke="#71717A" strokeWidth="4" />
            <circle cx="46" cy="96" r="12" fill="#1E293B" />
            <circle cx="98" cy="42" r="10" fill="#FDE68A" fillOpacity="0.85" />
          </g>
        </svg>
      );
    case 'cable-braided':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#ECECE8" />
          <circle cx="160" cy="116" r="64" fill="none" stroke="#18181B" strokeWidth="10" />
          <circle cx="160" cy="116" r="54" fill="none" stroke="#3F3F46" strokeWidth="4" strokeDasharray="4 4" />
          <rect x="92" y="168" width="44" height="18" rx="4" fill="#27272A" />
          <rect x="136" y="172" width="14" height="10" rx="2" fill="#A1A1AA" />
          <rect x="184" y="168" width="44" height="18" rx="4" fill="#27272A" />
          <rect x="170" y="172" width="14" height="10" rx="2" fill="#A1A1AA" />
        </svg>
      );
    case 'cable-car':
      return (
        <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
          <rect width="320" height="240" fill="#EFEFEA" />
          <g transform="translate(124, 34)">
            <rect x="0" y="0" width="72" height="58" rx="12" fill="#18181B" />
            <rect x="16" y="16" width="40" height="10" rx="5" fill="#128C7E" />
            <rect x="16" y="34" width="40" height="10" rx="5" fill="#27272A" stroke="#52525B" strokeWidth="1.5" />
            <path d="M12 58 L60 58 L50 132 L22 132 Z" fill="#27272A" />
            <rect x="28" y="132" width="16" height="28" rx="4" fill="#A1A1AA" />
            <circle cx="36" cy="166" r="6" fill="#71717A" />
          </g>
        </svg>
      );
    default:
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#EFEFEA] text-zinc-500">
          <Smartphone className="h-10 w-10 text-zinc-400" strokeWidth={1.5} />
        </div>
      );
  }
}

export function ProductCard({product, shopConfig, onSelect}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  const categoryLabel = CATEGORY_META[product.category].shortTitle;
  const hasPrice = product.price.trim().length > 0;
  const priceDisplay = hasPrice ? `${product.price} ${product.currency}` : 'پەیوەندی بکە بۆ نرخ';

  const whatsappOrderUrl = buildWhatsAppUrl(
    shopConfig.whatsappNumber || shopConfig.phoneDisplay,
    `سڵاو ${shopConfig.shopName}، دەمەوێت ئەم کاڵایە داوا بکەم:\n• ${product.name}\n• نرخ: ${priceDisplay}`
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_12px_30px_-14px_rgba(20,20,22,0.16)]">
      {/* 4:3 Image Area (~65-75% visual emphasis) */}
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFEFEA] text-right focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#128C7E]"
      >
        {product.imageUrl && !imgError ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <ProductIllustration kind={product.visualKind} />
        )}
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-2">
          {/* Unboxed metadata with typographic separator */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500">
            <span>{categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{product.availability}</span>
          </div>

          <button
            type="button"
            onClick={() => onSelect(product)}
            className="block text-right text-base font-semibold leading-snug text-[#141416] transition-colors hover:text-[#128C7E]"
          >
            {product.name}
          </button>

          <p className="text-sm leading-relaxed text-zinc-600 line-clamp-2">{product.subtitle}</p>
          <p className="text-xs text-zinc-400 font-mono" dir="auto">
            {product.compatibility}
          </p>
        </div>

        {/* Baseline-aligned Price + WhatsApp Action */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-zinc-100 pt-4">
          <div className="min-w-0">
            <span className="block text-[11px] text-zinc-400">نرخ</span>
            <span className="text-[15px] font-bold text-[#141416] tabular-nums">
              {priceDisplay}
            </span>
          </div>

          <a
            href={whatsappOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#128C7E] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#0E7468] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E]"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>داواکردن</span>
          </a>
        </div>
      </div>
    </article>
  );
}
