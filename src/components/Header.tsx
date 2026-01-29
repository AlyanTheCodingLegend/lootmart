'use client';

import { Area } from '@/types';
import { MapPin } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface HeaderProps {
  selectedArea: Area | null;
  onAreaClick: () => void;
}

export default function Header({ selectedArea, onAreaClick }: HeaderProps) {
  return (
    <div className="w-full border-b border-gray-100 bg-white">
      <div className="flex md:justify-between justify-center items-center w-full px-4 py-3 min-w-0 relative max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Image 
            src="https://www.lootmart.com.pk/_next/image?url=%2Flogo-header-300x147.png&w=384&q=75"
            alt="LootMart"
            width={150}
            height={73}
            className="h-9 w-auto md:h-11"
            priority
          />
        </Link>

        {/* Desktop Area Selector */}
        <div className="hidden md:flex shrink-0 items-center gap-2">
          <button
            onClick={onAreaClick}
            className="flex items-center gap-2 text-left w-[200px] border-none bg-transparent hover:bg-gray-100 rounded-md px-3 py-2 text-sm transition-colors"
          >
            <div className="flex items-center gap-2 text-left">
              <MapPin className="w-4 h-4 text-gray-600 flex-shrink-0" />
              <div className="flex flex-col min-w-0">
                <span className="text-xs text-gray-500">Location</span>
                <span className="text-sm font-medium truncate">
                  {selectedArea ? selectedArea.name : 'Select area'}
                </span>
              </div>
            </div>
          </button>
        </div>

        {/* Mobile Area Selector */}
        <div className="md:hidden absolute right-4 top-1/2 -translate-y-1/2">
          <button
            onClick={onAreaClick}
            className="flex items-center gap-1.5 text-xs text-gray-700 hover:text-gray-900 transition-colors"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span className="font-medium">
              {selectedArea ? selectedArea.name.split(',')[0] : 'Select area'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
