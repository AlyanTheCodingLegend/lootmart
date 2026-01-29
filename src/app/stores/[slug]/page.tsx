'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Area, Store, Product, ProductResponse } from '@/types';
import AreaModal from '@/components/AreaModal';
import Header from '@/components/Header';
import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function StorePage() {
  const params = useParams();
  const slug = params.slug as string;
  const { addToCart } = useCart();

  const [areas, setAreas] = useState<Area[]>([]);
  const [allStores, setAllStores] = useState<Store[]>([]);
  const [store, setStore] = useState<Store | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedArea, setSelectedArea] = useState<Area | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [productsLoading, setProductsLoading] = useState(false);

  useEffect(() => {
    // Fetch areas and stores
    Promise.all([
      fetch('https://www.lootmart.com.pk/api/areas').then((res) => res.json()),
      fetch('https://www.lootmart.com.pk/api/stores').then((res) => res.json()),
    ])
      .then(([areasData, storesData]) => {
        setAreas(areasData);
        setAllStores(storesData);
        
        // Find the current store
        const currentStore = storesData.find((s: Store) => s.slug === slug);
        setStore(currentStore);
        setLoading(false);
        
        // Show modal on first load
        setIsModalOpen(true);
      })
      .catch((err) => {
        console.error('Error fetching data:', err);
        setLoading(false);
      });
  }, [slug]);

  useEffect(() => {
    if (selectedArea && store) {
      // Fetch products for this store
      const fetchProducts = async () => {
        setProductsLoading(true);
        try {
          const response = await fetch(
            `https://www.lootmart.com.pk/api/search?store_id=${store.id}&page_start=0&page_size=20&sort_by=popularity&sort_dir=desc&instock_only=true`
          );
          const data: ProductResponse = await response.json();
          setProducts(data.data);
        } catch (err) {
          console.error('Error fetching products:', err);
        } finally {
          setProductsLoading(false);
        }
      };
      fetchProducts();
    }
  }, [selectedArea, store]);

  const handleSelectArea = (area: Area) => {
    setSelectedArea(area);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F0]">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#FDB913] border-t-transparent" />
      </div>
    );
  }

  if (!store) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header selectedArea={selectedArea} onAreaClick={() => setIsModalOpen(true)} />
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex min-h-[60vh] items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-900">Store not found</h2>
              <p className="mt-4 text-gray-600">
                The store you&apos;re looking for doesn&apos;t exist.
              </p>
              <Link
                href="/"
                className="mt-6 inline-block rounded-lg bg-green-600 px-6 py-3 text-white font-medium hover:bg-green-700 transition-colors"
              >
                Go Home
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header selectedArea={selectedArea} onAreaClick={() => setIsModalOpen(true)} />

      <main className="flex-1 overflow-auto bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Store Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{store.name}</h1>
              {selectedArea && (
                <p className="mt-1 text-sm text-gray-500">
                  Delivering to {selectedArea.name}
                </p>
              )}
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Change Area
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-gray-200 bg-white px-3 py-2.5">
              <p className="text-xs text-gray-500">Delivery</p>
              <p className="mt-0.5 text-sm font-bold text-gray-900">
                Rs. {store.delivery_charges}
              </p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white px-3 py-2.5">
              <p className="text-xs text-gray-500">Min Order</p>
              <p className="mt-0.5 text-sm font-bold text-gray-900">
                Rs. {store.min_order_value}
              </p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white px-3 py-2.5">
              <p className="text-xs text-gray-500">Free Delivery</p>
              <p className="mt-0.5 text-sm font-bold text-gray-900">
                Rs. {store.free_delivery_threshold}+
              </p>
            </div>
            {store.same_day_delivery && (
              <div className="rounded-lg border border-green-200 bg-green-50 px-3 py-2.5">
                <p className="text-xs text-green-600">Delivery</p>
                <p className="mt-0.5 text-sm font-bold text-green-700">Same Day</p>
              </div>
            )}
          </div>
        </div>

        {!selectedArea ? (
          <div className="flex min-h-[40vh] items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-900">
                Select your delivery area
              </h2>
              <p className="mt-4 text-gray-600">
                Please select an area to see available products
              </p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="mt-6 rounded-lg bg-green-600 px-6 py-3 text-white font-medium hover:bg-green-700 transition-colors"
              >
                Select Area
              </button>
            </div>
          </div>
        ) : productsLoading ? (
          <div className="flex min-h-[40vh] items-center justify-center">
            <div className="text-center">
              <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-green-600 border-t-transparent mx-auto"></div>
              <p className="text-gray-600">Loading products...</p>
            </div>
          </div>
        ) : products.length === 0 ? (
          <div className="flex min-h-[40vh] items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-900">
                No products available
              </h2>
              <p className="mt-4 text-gray-600">
                Check back later or select a different area
              </p>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-3">
              <h2 className="text-lg font-bold text-gray-900">Products</h2>
              <p className="mt-1 text-sm text-gray-500">
                {products.length} products available
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="group relative flex flex-col rounded-lg border border-gray-200 bg-white p-2.5 transition-all hover:shadow-md"
                >
                  {/* Product Image */}
                  <div className="relative aspect-square w-full overflow-hidden rounded-md bg-gray-50">
                    {product.images.length > 0 ? (
                      <Image
                        src={product.images[0].src}
                        alt={product.images[0].alt || product.title}
                        fill
                        className="object-contain p-1.5"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <ShoppingCart className="h-10 w-10 text-gray-200" />
                      </div>
                    )}
                    {product.is_less_than_10 && (
                      <div className="absolute top-1.5 right-1.5 rounded-md bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        Low Stock
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className="mt-2 flex flex-1 flex-col">
                    <h3 className="text-xs font-medium text-gray-900 line-clamp-2 leading-tight min-h-[32px]">
                      {product.title}
                    </h3>
                    {product.brand.name && (
                      <p className="mt-0.5 text-[10px] text-gray-400 uppercase">{product.brand.name}</p>
                    )}
                    <div className="mt-1 flex items-baseline justify-between">
                      <p className="text-sm font-bold text-gray-900">
                        Rs. {product.price}
                      </p>
                      {product.in_stock ? (
                        <span className="text-[10px] font-semibold text-green-600">
                          In Stock
                        </span>
                      ) : (
                        <span className="text-[10px] font-semibold text-red-600">
                          Out
                        </span>
                      )}
                    </div>

                    {/* Add to Cart Button */}
                    <button
                      onClick={() => addToCart(product)}
                      disabled={!product.in_stock}
                      className={`mt-auto w-full flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-all active:scale-95 ${
                        product.in_stock
                          ? 'bg-[#FDB913] text-[#0B2F5C] hover:bg-[#E5A711] shadow-sm hover:shadow'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      {product.in_stock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        </div>
      </main>

      <AreaModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        areas={areas}
        onSelectArea={handleSelectArea}
        title={`Select Area for ${store.name}`}
        subtitle="Choose your delivery area"
        stores={allStores}
        selectedStoreSlug={slug}
      />
    </div>
  );
}
