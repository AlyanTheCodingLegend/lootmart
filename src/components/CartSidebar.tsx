'use client';

import { useCart } from '@/context/CartContext';
import { X, Plus, Minus, Trash2, ShoppingCart } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function CartSidebar() {
  const { cart, removeFromCart, updateQuantity, cartTotal, isCartOpen, setIsCartOpen, itemCount } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // On Desktop: Always show if we have items (or if specifically opened? Logic says "always appears if even single product sidebar should show")
  // On Mobile: Use standard isCartOpen toggle behavior.
  
  const showCart = itemCount > 0;
  
  if (!showCart) return null;

  // Mobile Floating Button (Only visible on mobile when closed)
  const mobileFloatingButton = !isCartOpen && (
    <button
      onClick={() => setIsCartOpen(true)}
      className="md:hidden fixed bottom-6 right-6 z-40 bg-[#FDB913] text-[#0B2F5C] p-4 rounded-full shadow-lg hover:bg-[#E5A711] transition-transform hover:scale-105 flex items-center gap-2 font-bold"
    >
      <ShoppingCart size={24} />
      <span className="bg-[#0B2F5C] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center -ml-2 -mt-4">
        {itemCount}
      </span>
    </button>
  );

  return (
    <>
      {mobileFloatingButton}

      {/* Mobile Backdrop (Hidden on Desktop) */}
      {isCartOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-40 transition-opacity"
          onClick={() => setIsCartOpen(false)}
        />
      )}

      {/* Cart Container */}
      <div className={`
        fixed z-50 bg-white shadow-2xl transition-transform duration-300 ease-in-out flex flex-col
        /* Mobile: Bottom Sheet (Controlled by isCartOpen) */
        bottom-0 left-0 right-0 rounded-t-2xl h-[85vh] transform ${isCartOpen ? 'translate-y-0' : 'translate-y-full'}
        md:translate-y-0 md:rounded-tl-2xl md:rounded-bl-2xl
        /* Desktop: Fixed Right Sidebar (Always visible if items > 0) */
        md:top-0 md:bottom-0 md:left-auto md:right-0 md:w-[400px] md:h-full
      `}>
        {/* Header */}
        <div className="p-4 border-b flex justify-between items-center bg-gray-50 md:rounded-tl-2xl rounded-t-2xl">
          <div className="flex items-center gap-2">
            <ShoppingCart className="text-[#0B2F5C]" />
            <h2 className="text-lg font-bold text-[#0B2F5C]">Your Cart ({itemCount})</h2>
          </div>
          {/* Close button only needed on mobile since desktop is always-on */}
          <button 
            onClick={() => setIsCartOpen(false)}
            className="md:hidden p-2 hover:bg-gray-200 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
              <ShoppingCart size={48} className="opacity-20" />
              <p>Your cart is empty</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="text-[#FDB913] font-semibold hover:underline"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 bg-white p-3 rounded-xl border border-gray-100 shadow-sm">
                 <div className="relative h-20 w-20 shrink-0 bg-gray-50 rounded-lg overflow-hidden">
                   {item.images?.[0]?.src ? (
                    <Image
                      src={item.images[0].src}
                      alt={item.title}
                      fill
                      className="object-contain p-2"
                    />
                   ) : (
                     <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                       <ShoppingCart size={20} />
                     </div>
                   )}
                 </div>

                 <div className="flex-1 flex flex-col justify-between">
                   <div>
                     <h3 className="font-semibold text-gray-800 text-sm line-clamp-2">{item.title}</h3>
                     <p className="text-xs text-gray-500 mt-1">Rs. {item.price}</p>
                   </div>
                   
                   <div className="flex justify-between items-center mt-2">
                     <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                       <button 
                         onClick={() => updateQuantity(item.id, item.quantity - 1)}
                         className="p-1 hover:bg-white rounded-md transition-shadow shadow-sm"
                       >
                         <Minus size={14} className="text-gray-600" />
                       </button>
                       <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                       <button 
                         onClick={() => updateQuantity(item.id, item.quantity + 1)}
                         className="p-1 hover:bg-white rounded-md transition-shadow shadow-sm"
                       >
                         <Plus size={14} className="text-gray-600" />
                       </button>
                     </div>
                     
                     <button 
                       onClick={() => removeFromCart(item.id)}
                       className="text-red-400 hover:text-red-600 p-1"
                     >
                       <Trash2 size={16} />
                     </button>
                   </div>
                 </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-4 bg-gray-50 border-t space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-bold text-gray-900">Rs. {cartTotal}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">Delivery</span>
              <span className="text-green-600 font-medium">Calculated at checkout</span>
            </div>
            
            <div className="pt-2 border-t border-gray-200">
               <div className="flex justify-between items-center mb-4">
                <span className="font-bold text-lg text-[#0B2F5C]">Total</span>
                <span className="font-bold text-lg text-[#0B2F5C]">Rs. {cartTotal}</span>
              </div>
              
              <button 
                disabled
                className="w-full py-3.5 bg-gray-300 text-gray-500 rounded-xl font-bold cursor-not-allowed flex items-center justify-center gap-2"
              >
                Checkout Not Available
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
