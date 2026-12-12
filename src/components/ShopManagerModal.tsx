import {ChangeEvent, FormEvent, useEffect, useState} from 'react';
import {ImagePlus, RotateCcw, Trash2, X} from 'lucide-react';
import {
  CATEGORY_META,
  ProductCategory,
  ProductItem,
  ShopConfig,
} from '../data/shopData';

interface ShopManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  shopConfig: ShopConfig;
  onSaveConfig: (next: ShopConfig) => void;
  products: ProductItem[];
  onAddProduct: (product: ProductItem) => void;
  onDeleteProduct: (id: string) => void;
  onResetAll: () => void;
}

function resizeImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 800;
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function ShopManagerModal({
  isOpen,
  onClose,
  shopConfig,
  onSaveConfig,
  products,
  onAddProduct,
  onDeleteProduct,
  onResetAll,
}: ShopManagerModalProps) {
  const [tab, setTab] = useState<'add' | 'settings'>('add');

  // Shop config draft
  const [shopName, setShopName] = useState(shopConfig.shopName);
  const [phoneDisplay, setPhoneDisplay] = useState(shopConfig.phoneDisplay);
  const [address, setAddress] = useState(shopConfig.address);
  const [workingHours, setWorkingHours] = useState(shopConfig.workingHours);

  useEffect(() => {
    if (isOpen) {
      setShopName(shopConfig.shopName);
      setPhoneDisplay(shopConfig.phoneDisplay);
      setAddress(shopConfig.address);
      setWorkingHours(shopConfig.workingHours);
    }
  }, [isOpen, shopConfig]);

  // New product draft
  const [category, setCategory] = useState<ProductCategory>('cases');
  const [name, setName] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [compatibility, setCompatibility] = useState('');
  const [price, setPrice] = useState('');
  const [currency, setCurrency] = useState<'د.ع' | '$'>('د.ع');
  const [imageUrl, setImageUrl] = useState('');
  const [savedNotice, setSavedNotice] = useState('');

  if (!isOpen) return null;

  const handlePhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await resizeImageToDataUrl(file);
      setImageUrl(compressed);
    } catch {
      // Ignore unreadable file
    }
  };

  const handleCreateProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddProduct({
      id: `custom-${Date.now()}`,
      category,
      name: name.trim(),
      subtitle: subtitle.trim() || 'کوالێتی بەرز و بەردەست لە دوکان',
      compatibility: compatibility.trim() || 'هەموو مۆدێلەکان',
      price: price.trim(),
      currency,
      availability: 'بەردەستە',
      imageUrl: imageUrl || undefined,
    });
    setName('');
    setSubtitle('');
    setCompatibility('');
    setPrice('');
    setImageUrl('');
    setSavedNotice('کاڵا نوێیەکە زیادکرا.');
    window.setTimeout(() => setSavedNotice(''), 2500);
  };

  const handleSaveShopConfig = (e: FormEvent) => {
    e.preventDefault();
    onSaveConfig({
      shopName: shopName.trim() || shopConfig.shopName,
      phoneDisplay: phoneDisplay.trim() || shopConfig.phoneDisplay,
      whatsappNumber: phoneDisplay.trim() || shopConfig.whatsappNumber,
      address: address.trim() || shopConfig.address,
      workingHours: workingHours.trim() || shopConfig.workingHours,
    });
    setSavedNotice('زانیاری دوکان پاشەکەوت کرا.');
    window.setTimeout(() => setSavedNotice(''), 2500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="بەڕێوەبردنی دوکان و کاڵاکان"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <h2 className="text-lg font-bold text-[#141416]">بەڕێوەبردنی کاڵا و زانیاری دوکان</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="داخستن"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-50 px-6 py-2.5">
          <button
            type="button"
            onClick={() => setTab('add')}
            className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
              tab === 'add' ? 'bg-white text-[#141416] shadow-xs' : 'text-zinc-600'
            }`}
          >
            زیادکردنی کاڵا و نرخ
          </button>
          <button
            type="button"
            onClick={() => setTab('settings')}
            className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
              tab === 'settings' ? 'bg-white text-[#141416] shadow-xs' : 'text-zinc-600'
            }`}
          >
            ناوی دوکان و ژمارەی واتسئەپ
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {savedNotice && (
            <div className="mb-4 rounded-xl border border-[#128C7E]/30 bg-[#128C7E]/10 px-4 py-2.5 text-xs font-semibold text-[#0E7468]">
              {savedNotice}
            </div>
          )}

          {tab === 'add' ? (
            <div className="space-y-8">
              <form onSubmit={handleCreateProduct} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-700">
                      بەشی کاڵا
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as ProductCategory)}
                      className="h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm"
                    >
                      <option value="cases">{CATEGORY_META.cases.title}</option>
                      <option value="protectors">{CATEGORY_META.protectors.title}</option>
                      <option value="cables">{CATEGORY_META.cables.title}</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-700">
                      ناوی کاڵا *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="نموونە: کەڤەری ئۆرجیناڵی ئایفۆن ١٦"
                      className="h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-medium text-zinc-700">
                      نرخ
                    </label>
                    <input
                      type="text"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="نموونە: 15,000"
                      className="h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-700">
                      دراو
                    </label>
                    <select
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value as 'د.ع' | '$')}
                      className="h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm"
                    >
                      <option value="د.ع">دینار (د.ع)</option>
                      <option value="$">دۆلار ($)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-700">
                      گونجاوە بۆ چ مۆبایلێک؟
                    </label>
                    <input
                      type="text"
                      value={compatibility}
                      onChange={(e) => setCompatibility(e.target.value)}
                      placeholder="iPhone 15 / 16 Pro Max"
                      className="h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-zinc-700">
                      وێنەی کاڵا (هەڵبژێردراو)
                    </label>
                    <label className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 px-3 text-xs font-medium text-zinc-700 hover:bg-zinc-100">
                      <ImagePlus className="h-4 w-4" />
                      <span>{imageUrl ? 'وێنەکە هەڵبژێردرا ✓' : 'بارکردنی وێنە لە مۆبایل/کۆمپیوتەر'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-700">
                    وردەکاری کورت
                  </label>
                  <input
                    type="text"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    placeholder="تایبەتمەندییەکانی کاڵاکە بنووسە..."
                    className="h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#128C7E] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0E7468]"
                >
                  زیادکردنی کاڵا بۆ وێبسایت
                </button>
              </form>

              {/* Existing Products List */}
              <div className="border-t border-zinc-200 pt-6">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#141416]">
                    کاڵا بەردەستەکان ({products.length})
                  </h3>
                  <button
                    type="button"
                    onClick={onResetAll}
                    className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 hover:text-zinc-900"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>گەڕاندنەوە بۆ بنەڕەت</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {products.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#141416]">{item.name}</p>
                        <p className="text-xs text-zinc-500">
                          {CATEGORY_META[item.category].shortTitle} ·{' '}
                          <span className="tabular-nums">
                            {item.price ? `${item.price} ${item.currency}` : 'بێ نرخ'}
                          </span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteProduct(item.id)}
                        aria-label={`سڕینەوەی ${item.name}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-zinc-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSaveShopConfig} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-700">
                  ناوی دوکان
                </label>
                <input
                  type="text"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  className="h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-700">
                  ژمارەی تەلەفۆن و واتسئەپ (بۆ نموونە: 0750 123 4567)
                </label>
                <input
                  type="tel"
                  dir="ltr"
                  value={phoneDisplay}
                  onChange={(e) => setPhoneDisplay(e.target.value)}
                  className="h-10 w-full rounded-lg border border-zinc-300 px-3 font-mono text-sm"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-700">
                  ناونیشانی دوکان
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-700">
                  کاتەکانی کارکردن
                </label>
                <input
                  type="text"
                  value={workingHours}
                  onChange={(e) => setWorkingHours(e.target.value)}
                  className="h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#128C7E] px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0E7468]"
              >
                پاشەکەوتکردنی زانیاری دوکان
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
