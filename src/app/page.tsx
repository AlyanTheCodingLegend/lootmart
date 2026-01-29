'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Area, Store } from '@/types';
import AreaModal from '@/components/AreaModal';
import Header from '@/components/Header';
import {
  MapPin,
  Truck,
  ShoppingBag,
  Zap,
  Store as StoreIcon,
  ChevronRight
} from 'lucide-react';

export default function Home() {
  const [areas, setAreas] = useState<Area[]>([]);
  const [allStores, setAllStores] = useState<Store[]>([]);
  const [areaStores, setAreaStores] = useState<Store[]>([]);
  const [selectedArea, setSelectedArea] = useState<Area | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  /* =========================
     Fetch Initial Data
  ========================== */
  useEffect(() => {
    Promise.all([
      fetch('https://www.lootmart.com.pk/api/areas').then(res => res.json()),
      fetch('https://www.lootmart.com.pk/api/stores').then(res => res.json())
    ]).then(([areasData, storesData]) => {
      setAreas(areasData);
      setAllStores(storesData);
      setLoading(false);
      setIsModalOpen(true);
    }).catch(() => setLoading(false));
  }, []);

  /* =========================
     Fetch Area Stores
  ========================== */
  useEffect(() => {
    if (!selectedArea) {
      setAreaStores([]);
      return;
    }

    fetch(`https://www.lootmart.com.pk/api/stores?area_id=${selectedArea.id}`)
      .then(res => res.json())
      .then(data => setAreaStores(data))
      .catch(err => console.error(err));
  }, [selectedArea]);

  const unavailableStores = selectedArea 
    ? allStores.filter(store => !areaStores.some(as => as.id === store.id))
    : [];

  /* =========================
     Loading
  ========================== */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F0]">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#FDB913] border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F0] flex flex-col">
      <Header selectedArea={selectedArea} onAreaClick={() => setIsModalOpen(true)} />

      <main className="flex-1">

        {/* =========================
           HERO (ALWAYS VISIBLE)
        ========================== */}
        <section className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h1 className="text-5xl font-bold text-[#0B2F5C] mb-6">
            Welcome to <span className="text-[#FDB913]">Loot Mart</span>
          </h1>

          <p className="text-gray-600 mb-10">
            Your one-stop shop for convenient grocery delivery
          </p>

          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-3 border border-amber-300 rounded-lg bg-amber-50 text-[#FDB913] font-semibold hover:bg-amber-100"
          >
            <MapPin className="h-5 w-5" />
            {selectedArea ? 'Change Area' : 'Select your area'}
          </button>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {[
              { icon: Zap, title: 'Same-Day', desc: 'Fast delivery', color: 'bg-blue-500' },
              { icon: Truck, title: 'Free Delivery', desc: 'On min orders', color: 'bg-green-500' },
              { icon: StoreIcon, title: 'Multi-Store', desc: 'All in one place', color: 'bg-purple-500' },
              { icon: ShoppingBag, title: 'Easy Order', desc: 'Quick checkout', color: 'bg-orange-500' }
            ].map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="bg-white rounded-xl p-6 shadow-sm border">
                <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center mb-4`}>
                  <Icon className="text-white" />
                </div>
                <h3 className="font-bold text-[#0B2F5C]">{title}</h3>
                <p className="text-sm text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* =========================
           PROMO BANNER
        ========================== */}
        {selectedArea && (
          <section className="max-w-7xl mx-auto px-4 mt-8 mb-10">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center">
                  <Truck className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-[#0B2F5C]">
                    Get Free Delivery on Your Orders 🎉
                  </h3>
                  <p className="text-sm text-gray-600">
                    Sign up now and enjoy free delivery
                  </p>
                </div>
              </div>

              <button className="bg-[#FDB913] px-6 py-3 rounded-lg font-bold text-[#0B2F5C] hover:bg-[#E5A711]">
                Sign up with Google
              </button>
            </div>
          </section>
        )}

        {/* =========================
           ALL STORES (NO AREA SELECTED)
        ========================== */}
        {!selectedArea && (
          <section className="max-w-7xl mx-auto px-4 mb-20">
            <h2 className="text-3xl font-bold text-[#0B2F5C] mb-6">
              All Stores
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allStores.map(store => (
                <div key={store.id} className="bg-white rounded-xl p-6 border transition hover:shadow-lg">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-[#0B2F5C]">{store.name}</h3>
                      <p className="text-sm text-gray-600 flex items-center gap-1">
                        <StoreIcon size={14} /> Mart
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <Info label="Min Order" value={`Rs. ${store.min_order_value}`} />
                    <Info label="Delivery Fee" value={`Rs. ${store.delivery_charges}`} />
                    <Info label="Free Delivery" value={`Rs. ${store.free_delivery_threshold}+`} />
                    <Info label="Type" value={store.store_type} />
                  </div>
                  
                   <div className="mt-4 pt-4 border-t border-gray-100">
                     <button 
                       onClick={() => setIsModalOpen(true)}
                       className="w-full py-2 text-center text-[#FDB913] font-medium bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors"
                     >
                       Select Area to Order
                     </button>
                   </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* =========================
           AVAILABLE STORES (AREA SELECTED)
        ========================== */}
        {selectedArea && (
          <section className="max-w-7xl mx-auto px-4 mb-20">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-[#0B2F5C]">
                Stores in <span className="text-[#FDB913]">{selectedArea.name}</span>
              </h2>
              <p className="text-gray-600 mt-2">
                {areaStores.length} store delivers to your area
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {areaStores.map(store => (
                <Link key={store.id} href={`/stores/${store.slug}`}>
                  <div className="bg-white rounded-xl p-6 border-2 border-green-200 hover:shadow-lg transition group">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-[#0B2F5C]">{store.name}</h3>
                        <p className="text-sm text-gray-600 flex items-center gap-1">
                          <StoreIcon size={14} /> Mart
                        </p>
                      </div>
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                        Available
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <Info label="Min Order" value={`Rs. ${store.min_order_value}`} />
                      <Info label="Delivery Fee" value={`Rs. ${store.delivery_charges}`} />
                      <Info label="Free Delivery" value={`Rs. ${store.free_delivery_threshold}+`} />
                      <Info label="Type" value={store.store_type} />
                    </div>

                    <div className="flex justify-between items-center border-t pt-3">
                      <span className="text-green-600 flex items-center gap-2 text-sm">
                        <MapPin size={14} /> Delivers to {selectedArea.name}
                      </span>
                      <ChevronRight className="text-gray-400 group-hover:text-gray-600" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* =========================
           UNAVAILABLE STORES (AREA SELECTED)
        ========================== */}
        {selectedArea && unavailableStores.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 mb-20 opacity-60">
            <h2 className="text-3xl font-bold text-[#0B2F5C] mb-6">
              Other Stores
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {unavailableStores.map(store => (
                <div key={store.id} className="bg-white rounded-xl p-6 border">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-bold">{store.name}</h3>
                      <p className="text-sm text-gray-500">Mart</p>
                    </div>
                    <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">
                      Unavailable
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 mb-4 mt-4 opacity-50">
                    <Info label="Min Order" value={`Rs. ${store.min_order_value}`} />
                    <Info label="Delivery Fee" value={`Rs. ${store.delivery_charges}`} />
                    <Info label="Free Delivery" value={`Rs. ${store.free_delivery_threshold}+`} />
                    <Info label="Type" value={store.store_type} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

      </main>

      <AreaModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        areas={areas}
        onSelectArea={setSelectedArea}
      />
    </div>
  );
}

/* =========================
   Small Info Card
========================= */
function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-50 border rounded-lg p-3">
      <p className="text-xs text-gray-500 font-semibold">{label}</p>
      <p className="font-bold text-sm">{value}</p>
    </div>
  );
}
