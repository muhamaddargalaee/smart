import {useMemo, useState} from 'react';
import {Search, SlidersHorizontal, X} from 'lucide-react';
import {
  CATEGORY_META,
  ProductCategory,
  ProductItem,
  ShopConfig,
} from '../data/shopData';
import {ProductCard} from './ProductCard';

interface ProductCatalogProps {
  products: ProductItem[];
  shopConfig: ShopConfig;
  onSelectProduct: (product: ProductItem) => void;
  onOpenManager: () => void;
}

const CATEGORIES_ORDER: ProductCategory[] = ['cases', 'protectors', 'cables'];

export function ProductCatalog({
  products,
  shopConfig,
  onSelectProduct,
  onOpenManager,
}: ProductCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | ProductCategory>('all');
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCat = activeFilter === 'all' || item.category === activeFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.compatibility.toLowerCase().includes(q)
      );
    });
  }, [products, activeFilter, query]);

  const visibleCategories =
    activeFilter === 'all' ? CATEGORIES_ORDER : [activeFilter];

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:py-16">
      {/* Catalog Filter Toolbar */}
      <div className="mb-10 flex flex-col gap-4 border-b border-zinc-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Segmented Category Filter */}
        <div
          role="tablist"
          aria-label="فلتەرکردنی بەشەکانی کاڵا"
          className="flex flex-wrap items-center gap-1 rounded-xl bg-zinc-200/70 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            onClick={() => setActiveFilter('all')}
            className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeFilter === 'all'
                ? 'bg-white text-[#141416] shadow-xs'
                : 'text-zinc-600 hover:text-[#141416]'
            }`}
          >
            هەموو بەشەکان
          </button>
          {CATEGORIES_ORDER.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeFilter === cat}
              onClick={() => setActiveFilter(cat)}
              className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeFilter === cat
                  ? 'bg-white text-[#141416] shadow-xs'
                  : 'text-zinc-600 hover:text-[#141416]'
              }`}
            >
              {CATEGORY_META[cat].shortTitle}
            </button>
          ))}
        </div>

        {/* Search + Shop Owner Manage Button */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64 sm:flex-initial">
            <Search
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="گەڕان لە کاڵاکان..."
              className="h-10 w-full rounded-lg border border-zinc-200 bg-white pr-9 pl-8 text-sm text-[#141416] placeholder:text-zinc-400 focus:border-[#128C7E] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="پاککردنەوەی گەڕان"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenManager}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-50 whitespace-nowrap shrink-0"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>زیادکردنی وێنە و نرخ</span>
          </button>
        </div>
      </div>

      {/* Distinct Separated Category Sections */}
      <div className="space-y-16">
        {visibleCategories.map((cat) => {
          const meta = CATEGORY_META[cat];
          const items = filteredProducts.filter((p) => p.category === cat);

          return (
            <div key={cat} id={meta.id} className="scroll-mt-24">
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="text-xs font-mono text-zinc-400">{meta.sectionNumber}</span>
                  <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#141416] sm:text-[28px]">
                    {meta.title}
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-sm text-zinc-600">{meta.subtitle}</p>
                </div>
                <span className="text-xs font-medium text-zinc-500 tabular-nums whitespace-nowrap">
                  {items.length} کاڵا
                </span>
              </div>

              {items.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                  {items.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      shopConfig={shopConfig}
                      onSelect={onSelectProduct}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-zinc-300 bg-white/70 p-10 text-center">
                  <p className="text-sm font-medium text-zinc-700">
                    هیچ کاڵایەک لەم بەشەدا بەم گەڕانە نەدۆزرایەوە.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setActiveFilter('all');
                    }}
                    className="mt-3 text-xs font-semibold text-[#128C7E] hover:underline"
                  >
                    پیشاندانی هەموو کاڵاکان
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
