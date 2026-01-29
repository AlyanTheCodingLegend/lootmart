'use client';

import { Area, Store } from '@/types';
import { X } from 'lucide-react';
import Image from 'next/image';

interface AreaModalProps {
  isOpen: boolean;
  onClose: () => void;
  areas: Area[];
  onSelectArea: (area: Area) => void;
  title?: string;
  subtitle?: string;
  stores?: Store[];
  selectedStoreSlug?: string;
}

export default function AreaModal({
  isOpen,
  onClose,
  areas,
  onSelectArea,
  title = 'Choose delivery area',
  subtitle = 'Select your location to see available stores',
  stores = [],
  selectedStoreSlug,
}: AreaModalProps) {
  if (!isOpen) return null;

  const selectedStore = stores.find((s) => s.slug === selectedStoreSlug);
  const availableAreaIds = selectedStore?.store_areas.map((sa) => sa.area_id) || [];

  const isAreaAvailable = (areaId: number) => {
    if (!selectedStore) return true;
    return availableAreaIds.includes(areaId);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="relative w-full max-w-md max-h-[85vh] overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="border-b border-gray-100 px-6 py-5">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{title}</h2>
              <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
            </div>
            <button
              onClick={onClose}
              className="rounded-full p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Areas List */}
        <div className="overflow-y-auto px-6 py-4" style={{ maxHeight: 'calc(85vh - 160px)' }}>
          <div className="space-y-3">
            {areas.map((area) => {
              const available = isAreaAvailable(area.id);
              
              return (
                <button
                  key={area.id}
                  onClick={() => {
                    if (available) {
                      onSelectArea(area);
                      onClose();
                    }
                  }}
                  disabled={!available}
                  className={`w-full text-left rounded-xl p-4 transition-all ${
                    available
                      ? 'bg-white hover:bg-gray-50 cursor-pointer border border-gray-200'
                      : 'bg-gray-50 cursor-not-allowed opacity-50 border border-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        {selectedStore && available && (
                          <div className="shrink-0">
                            <svg 
                              width="24" 
                              height="24" 
                              viewBox="0 0 24 24" 
                              fill="none" 
                              xmlns="http://www.w3.org/2000/svg"
                              className="text-green-600"
                            >
                              <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.2"/>
                              <path 
                                d="M9 12l2 2 4-4" 
                                stroke="currentColor" 
                                strokeWidth="2" 
                                strokeLinecap="round" 
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                        )}
                        <div>
                          <h3 className={`font-medium ${available ? 'text-gray-900' : 'text-gray-500'}`}>
                            {area.name}
                          </h3>
                          <p className={`text-sm ${available ? 'text-gray-600' : 'text-gray-400'}`}>
                            {area.cities.name}
                          </p>
                        </div>
                      </div>
                      {selectedStore && (
                        <p className={`mt-2 text-sm ${available ? 'text-green-600' : 'text-gray-500'}`}>
                          {available
                            ? `${selectedStore.name} delivers here`
                            : 'Not available'}
                        </p>
                      )}
                    </div>
                    {available && (
                      <span className="text-sm font-medium text-green-600">
                        Available
                      </span>
                    )}
                    {!available && selectedStore && (
                      <span className="text-sm font-medium text-gray-400">
                        Not available
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Close Button */}
        <div className="border-t border-gray-100 px-6 py-4">
          <button
            onClick={onClose}
            className="w-full rounded-lg bg-gray-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-900 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
