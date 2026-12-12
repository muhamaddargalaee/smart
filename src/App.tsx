import {useEffect, useState} from 'react';
import {
  DEFAULT_PRODUCTS,
  DEFAULT_SHOP_CONFIG,
  ProductItem,
  ShopConfig,
} from './data/shopData';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ProductCatalog} from './components/ProductCatalog';
import {RepairSection} from './components/RepairSection';
import {QrCodeSection} from './components/QrCodeSection';
import {Footer} from './components/Footer';
import {ProductModal} from './components/ProductModal';
import {ShopManagerModal} from './components/ShopManagerModal';

const STORAGE_CONFIG_KEY = 'mobile_shop_config_v3';
const STORAGE_PRODUCTS_KEY = 'mobile_shop_products_v2';

export default function App() {
  const [shopConfig, setShopConfig] = useState<ShopConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CONFIG_KEY);
      if (saved) return {...DEFAULT_SHOP_CONFIG, ...JSON.parse(saved)};
    } catch {
      // Ignore storage read failure
    }
    return DEFAULT_SHOP_CONFIG;
  });

  const [products, setProducts] = useState<ProductItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PRODUCTS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage read failure
    }
    return DEFAULT_PRODUCTS;
  });

  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [managerOpen, setManagerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(shopConfig));
    } catch {
      // Ignore storage quota errors
    }
  }, [shopConfig]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PRODUCTS_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  const handleAddProduct = (newProduct: ProductItem) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetAll = () => {
    setShopConfig(DEFAULT_SHOP_CONFIG);
    setProducts(DEFAULT_PRODUCTS);
    try {
      localStorage.removeItem(STORAGE_CONFIG_KEY);
      localStorage.removeItem(STORAGE_PRODUCTS_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#141416]">
      <Header shopConfig={shopConfig} />

      <main>
        <HeroSection shopConfig={shopConfig} />

        <ProductCatalog
          products={products}
          shopConfig={shopConfig}
          onSelectProduct={setSelectedProduct}
          onOpenManager={() => setManagerOpen(true)}
        />

        <RepairSection shopConfig={shopConfig} />

        <QrCodeSection shopConfig={shopConfig} />
      </main>

      <Footer
        shopConfig={shopConfig}
        onOpenManager={() => setManagerOpen(true)}
      />

      <ProductModal
        product={selectedProduct}
        shopConfig={shopConfig}
        onClose={() => setSelectedProduct(null)}
      />

      <ShopManagerModal
        isOpen={managerOpen}
        onClose={() => setManagerOpen(false)}
        shopConfig={shopConfig}
        onSaveConfig={setShopConfig}
        products={products}
        onAddProduct={handleAddProduct}
        onDeleteProduct={handleDeleteProduct}
        onResetAll={handleResetAll}
      />
    </div>
  );
}
