import {useEffect, useState} from 'react';
import {MessageCircle, Smartphone, X} from 'lucide-react';
import {
  CATEGORY_META,
  ProductItem,
  ShopConfig,
  buildWhatsAppUrl,
} from '../data/shopData';

interface ProductModalProps {
  product: ProductItem | null;
  shopConfig: ShopConfig;
  onClose: () => void;
}

export function ProductModal({product, shopConfig, onClose}: ProductModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [product?.id]);

  if (!product) return null;

  const hasPrice = product.price.trim().length > 0;
  const priceDisplay = hasPrice ? `${product.price} ${product.currency}` : 'پەیوەندی بکە بۆ نرخ';
  const categoryTitle = CATEGORY_META[product.category].title;

  const whatsappOrderUrl = buildWhatsAppUrl(
    shopConfig.whatsappNumber || shopConfig.phoneDisplay,
    `سڵاو ${shopConfig.shopName}، دەمەوێت ئەم کاڵایە بکڕم:\n• ${product.name}\n• گونجاوە بۆ: ${product.compatibility}\n• نرخ: ${priceDisplay}`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="داخستن"
          className="absolute left-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-zinc-700 shadow-xs transition-colors hover:bg-zinc-100"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[4/3] w-full bg-[#EFEFEA]">
          {product.imageUrl && !imgError ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-zinc-500">
              <Smartphone className="h-12 w-12 text-zinc-400" strokeWidth={1.5} />
              <span className="text-sm font-medium">{product.name}</span>
            </div>
          )}
        </div>

        <div className="space-y-4 p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            <span>{categoryTitle}</span>
            <span aria-hidden="true">·</span>
            <span>{product.availability}</span>
          </div>

          <h3 id="modal-product-title" className="text-xl font-bold text-[#141416]">
            {product.name}
          </h3>

          <p className="text-sm leading-relaxed text-zinc-600">{product.subtitle}</p>

          <div className="rounded-xl bg-zinc-50 px-4 py-3 text-xs text-zinc-600">
            <span className="font-semibold text-zinc-800">گونجاوە بۆ: </span>
            <span dir="auto" className="font-mono">
              {product.compatibility}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-4">
            <div>
              <span className="block text-xs text-zinc-400">نرخی کاڵا</span>
              <span className="text-xl font-bold text-[#141416] tabular-nums">
                {priceDisplay}
              </span>
            </div>

            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#128C7E] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0E7468]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>داواکردن لە واتسئەپ</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
