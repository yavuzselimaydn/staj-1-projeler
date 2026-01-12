import {
  CheckCircle2,
  ChevronLeft,
  Layers,
  Lock,
  ShoppingCart,
  Trash2,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ROUTE_PATHS } from '@/constants/routes';
import { CART_TRUST_INDICATORS } from '@/constants/cart';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { removeFromCart } from '@/store/slices/cartSlice';

export const Cart = () => {
  const cart = useAppSelector(state => state.cart.items);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => {
    const itemPrice = item.discount_price ? Number(item.discount_price) : item.price;
    return acc + itemPrice * item.quantity;
  }, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;
  
  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
       {/* Header */}
       <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Shopping Cart</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {cart.length > 0 ? `You have ${cart.length} items in your cart` : 'Your cart is currently empty'}
          </p>
       </div>
       
       {cart.length === 0 ? (
         // --- Empty State Design ---
         <div className="flex flex-col items-center justify-center py-24 bg-white dark:bg-slate-800 rounded-3xl border border-dashed border-gray-200 dark:border-slate-700">
           <div className="relative mb-6">
              <div className="absolute inset-0 bg-indigo-100 dark:bg-indigo-900/30 rounded-full blur-xl"></div>
              <div className="relative w-24 h-24 bg-indigo-50 dark:bg-indigo-900/50 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                 <ShoppingCart size={40} />
              </div>
           </div>
           <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Your cart is empty</h2>
           <p className="text-gray-500 dark:text-gray-400 text-center max-w-md mb-8 leading-relaxed">
             Looks like you haven't added any software solutions yet. Browse our catalog to find the perfect template for your next project.
           </p>
           <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
             <Button variant="primary" onClick={() => navigate(ROUTE_PATHS.products)} icon={Layers} className="px-8 py-3 shadow-xl shadow-indigo-500/20">
                Browse Products
             </Button>
             <Button variant="secondary" onClick={() => navigate(ROUTE_PATHS.docs)} className="px-8 py-3">
                View Documentation
             </Button>
           </div>
           
           {/* Trust Indicators for Empty State */}
           <div className="mt-12 flex flex-wrap justify-center gap-4 sm:gap-8 text-sm text-gray-400">
              {CART_TRUST_INDICATORS.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <item.icon size={16} />
                  {item.label}
                </div>
              ))}
           </div>
         </div>
       ) : (
         // --- Populated Cart Design ---
         <div className="grid lg:grid-cols-3 gap-8">
           {/* Left Column: Items List */}
           <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => {
                const displayPrice = item.discount_price ? Number(item.discount_price) : item.price;
                const hasDiscount = item.discount_price && Number(item.discount_price) < item.price;
                
                return (
                  <div key={item.id} className="group bg-gradient-to-br from-white to-gray-50/50 dark:from-slate-800 dark:to-slate-800/50 p-6 rounded-2xl border border-gray-200/60 dark:border-slate-700/60 hover:border-indigo-300 dark:hover:border-indigo-600/50 flex flex-col sm:flex-row gap-6 hover:shadow-2xl hover:shadow-indigo-500/10 dark:hover:shadow-indigo-500/5 transition-all duration-300 relative overflow-hidden">
                     {/* Gradient Accent */}
                     <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-full blur-3xl group-hover:opacity-100 opacity-0 transition-opacity duration-500"></div>
                     
                     {/* Product Image */}
                     <div className="relative w-full sm:w-36 h-36 rounded-xl shrink-0 overflow-hidden shadow-lg">
                        <img 
                          src={item.image} 
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.parentElement!.classList.add('bg-gradient-to-br', 'from-indigo-500', 'to-purple-600');
                            e.currentTarget.parentElement!.innerHTML = `
                              <div class="absolute inset-0 flex items-center justify-center">
                                ${item.category === 'Mobile App' ? '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>' : 
                                  item.category === 'Desktop App' ? '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>' : 
                                  '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>'}
                              </div>
                            `;
                          }}
                        />
                        {hasDiscount && (
                          <div className="absolute top-2 right-2 bg-rose-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg animate-pulse">
                            -{Math.round(((item.price - Number(item.discount_price)) / item.price) * 100)}%
                          </div>
                        )}
                     </div>
                     
                     {/* Product Details */}
                     <div className="flex-1 flex flex-col justify-between relative z-10">
                        <div>
                           <div className="flex justify-between items-start gap-4">
                              <div className="flex-1">
                                 <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-1.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-tight">{item.title}</h3>
                                 {item.short_description && (
                                   <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2 leading-relaxed">{item.short_description}</p>
                                 )}
                                 <div className="flex items-center gap-2">
                                   <Badge variant="secondary" className="text-xs">
                                     {item.category}
                                   </Badge>
                                   <div className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                                     <CheckCircle2 size={12} /> 
                                     <span className="font-medium">Instant Access</span>
                                   </div>
                                 </div>
                              </div>
                              <button 
                                onClick={() => dispatch(removeFromCart(item.id))} 
                                className="text-gray-400 hover:text-red-500 p-2.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-all hover:scale-110 active:scale-95"
                                title="Remove item"
                              >
                                 <Trash2 size={18} />
                              </button>
                           </div>
                        </div>
                        
                        <div className="flex justify-between items-end mt-4">
                           <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                              <Lock size={14} />
                              <span>Lifetime Updates</span>
                           </div>
                           <div className="flex items-baseline gap-2">
                              {hasDiscount && (
                                <span className="text-lg text-gray-400 dark:text-gray-500 line-through font-medium">
                                  ${item.price}
                                </span>
                              )}
                              <span className="text-3xl font-black text-gray-900 dark:text-white">
                                ${displayPrice}
                              </span>
                           </div>
                        </div>
                     </div>
                  </div>
                );
              })}
              
              <div className="flex justify-between items-center mt-8 pt-4">
                  <button 
                     onClick={() => navigate(ROUTE_PATHS.products)} 
                     className="flex items-center text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
                  >
                     <ChevronLeft size={16} className="mr-1" /> Continue Shopping
                  </button>
              </div>
           </div>
           
           {/* Right Column: Order Summary */}
           <div className="lg:col-span-1">
              <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-gray-200 dark:border-slate-700 md:sticky md:top-24 shadow-xl shadow-gray-200/50 dark:shadow-none">
                 <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-6">Order Summary</h3>
                 
                 <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                      <span className="text-sm">Subtotal</span>
                      <span className="font-semibold text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                      <span className="text-sm">Tax (8%)</span>
                      <span className="font-semibold text-gray-900 dark:text-white">${tax.toFixed(2)}</span>
                    </div>
                 </div>
                 
                 <div className="border-t border-gray-200 dark:border-slate-700 pt-6 mb-8">
                   <div className="flex justify-between items-center mb-2">
                      <span className="text-base text-gray-600 dark:text-gray-400 font-medium">Total Amount</span>
                      <div className="flex flex-col items-end">
                        <span className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">${total.toFixed(2)}</span>
                        <span className="text-xs text-gray-400 mt-1">One-time payment</span>
                      </div>
                   </div>
                 </div>
                 
                 <Button className="w-full py-4 text-lg shadow-xl shadow-indigo-500/30 font-bold hover:shadow-2xl hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300">
                    Proceed to Checkout
                 </Button>
                 
                 <div className="mt-6 flex flex-col items-center gap-4">
                    <div className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-slate-900/50 px-4 py-2 rounded-full">
                       <Lock size={14} className="text-green-600 dark:text-green-400" /> 
                       <span>Secure 256-bit SSL Encrypted Payment</span>
                    </div>
                    <div className="flex gap-3">
                       <div className="h-8 px-3 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-md flex items-center justify-center text-xs font-bold shadow-sm">VISA</div>
                       <div className="h-8 px-3 bg-gradient-to-br from-orange-500 to-red-600 text-white rounded-md flex items-center justify-center text-xs font-bold shadow-sm">MC</div>
                       <div className="h-8 px-3 bg-gradient-to-br from-blue-400 to-blue-500 text-white rounded-md flex items-center justify-center text-xs font-bold shadow-sm">AMEX</div>
                       <div className="h-8 px-3 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-md flex items-center justify-center text-xs font-bold shadow-sm">PayPal</div>
                    </div>
                 </div>
              </div>
           </div>
         </div>
       )}
    </div>
  );
};
