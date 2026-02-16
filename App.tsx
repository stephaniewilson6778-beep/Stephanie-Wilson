
import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import AIShoppingAssistant from './components/AIShoppingAssistant';
import { PRODUCTS, CATEGORIES } from './constants';
import { Product, CartItem } from './types';
import { Heart, ChevronRight, ArrowRight, X, Star, CheckCircle2, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  // Persistence: Load cart from localStorage on init
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('shopnest_cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Persistence: Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('shopnest_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Toast auto-hide
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
  };

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;
    
    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }
    
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }
    
    return result;
  }, [activeCategory, searchQuery]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`Added ${product.name} to cart!`);
    // Optional: Auto-open cart? Keeping it closed for better UX unless they want to checkout
  };

  const updateCartQuantity = (id: number, delta: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      });
    });
  };

  const removeCartItem = (id: number) => {
    const item = cartItems.find(i => i.id === id);
    setCartItems(prev => prev.filter(item => item.id !== id));
    if (item) showToast(`Removed ${item.name} from cart`, 'error');
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
    showToast("Successfully subscribed to newsletter!");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col selection:bg-blue-100 selection:text-blue-900 relative">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-24 right-4 md:right-8 z-[2000] animate-in slide-in-from-right-10 fade-in duration-300">
          <div className={`flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl border ${
            toast.type === 'success' 
              ? 'bg-white border-blue-100 text-blue-900' 
              : 'bg-white border-red-100 text-red-900'
          }`}>
            {toast.type === 'success' ? (
              <CheckCircle2 className="text-blue-600" size={20} />
            ) : (
              <AlertCircle className="text-red-500" size={20} />
            )}
            <p className="font-bold text-sm">{toast.message}</p>
          </div>
        </div>
      )}

      <Header 
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)} 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[600px] overflow-hidden">
          <div className="absolute inset-0 bg-blue-600">
             <img 
               src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1920" 
               alt="Hero Tech" 
               className="w-full h-full object-cover mix-blend-overlay opacity-60"
             />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent flex items-center">
            <div className="container mx-auto px-4 md:px-8">
              <div className="max-w-2xl text-white">
                <span className="inline-block px-4 py-1 rounded-full bg-blue-500/30 backdrop-blur-sm border border-blue-400/30 text-xs font-bold uppercase tracking-widest mb-6">
                  Spring Collection 2024
                </span>
                <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
                  Elegance in Every <span className="text-blue-300">Detail.</span>
                </h2>
                <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-lg leading-relaxed">
                  Discover curated products designed for the modern lifestyle. Quality materials meet timeless blue-inspired design.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="bg-white text-blue-900 px-8 py-4 rounded-2xl font-bold hover:bg-blue-50 transition-all flex items-center gap-2 shadow-xl shadow-blue-900/20">
                    Shop Collection <ArrowRight size={20} />
                  </button>
                  <button className="bg-transparent border-2 border-white/30 hover:border-white text-white px-8 py-4 rounded-2xl font-bold transition-all">
                    View Catalog
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Categories */}
        <section className="py-12 bg-slate-50 border-b border-slate-200">
          <div className="container mx-auto px-4 md:px-8 flex items-center justify-between overflow-x-auto no-scrollbar gap-4 py-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setSearchQuery(''); // Clear search when picking a category
                }}
                className={`px-6 py-3 rounded-2xl whitespace-nowrap font-bold transition-all ${
                  activeCategory === cat 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                    : 'bg-white text-slate-600 hover:text-blue-600 hover:bg-white border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Product Grid */}
        <section className="py-16 container mx-auto px-4 md:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                {searchQuery ? `Search: "${searchQuery}"` : (activeCategory === 'All' ? 'Our Products' : activeCategory)}
              </h2>
              <div className="w-12 h-1 bg-blue-600 rounded-full mt-2" />
            </div>
            <p className="text-slate-500 font-medium hidden sm:block">Showing {filteredProducts.length} items</p>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart}
                  onViewDetails={setSelectedProduct}
                />
              ))}
            </div>
          ) : (
            <div className="py-20 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6 text-slate-300">
                <X size={40} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">No items found</h3>
              <p className="text-slate-500 max-w-sm mb-8">We couldn't find any products matching your current filters or search query.</p>
              <button 
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="text-blue-600 font-bold hover:underline underline-offset-4"
              >
                Clear all filters
              </button>
            </div>
          )}
        </section>

        {/* Promotional Banner */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-8">
            <div className="bg-blue-50 rounded-[40px] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
              <div className="flex-grow z-10">
                <h3 className="text-3xl md:text-4xl font-black text-blue-900 mb-4">Join the Nest Club</h3>
                <p className="text-blue-600 text-lg mb-8 max-w-md">
                  Sign up for our newsletter and get 20% off your first purchase plus exclusive access to limited drops.
                </p>
                
                {isSubscribed ? (
                  <div className="bg-white/60 backdrop-blur-sm border border-blue-200 rounded-3xl p-6 flex items-center gap-4 text-blue-900 font-bold max-w-md animate-in zoom-in-95 duration-300">
                    <CheckCircle2 className="text-blue-600" size={32} />
                    <div>
                      <p>You're all set!</p>
                      <p className="text-xs font-medium text-blue-500">Check your email for your welcome discount code.</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md">
                    <input 
                      required
                      type="email" 
                      placeholder="Enter your email" 
                      className="flex-grow bg-white border border-blue-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-200 outline-none"
                    />
                    <button type="submit" className="bg-blue-600 text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">
                      Subscribe
                    </button>
                  </form>
                )}
              </div>
              <div className="w-full md:w-1/2 flex justify-center z-10">
                <div className="relative group">
                   <div className="absolute inset-0 bg-blue-400 blur-3xl opacity-20 group-hover:opacity-30 transition-opacity" />
                   <img 
                    src="https://images.unsplash.com/photo-1491933382434-500287f9b54b?auto=format&fit=crop&q=80&w=800" 
                    alt="Lifestyle" 
                    className="w-[400px] h-[400px] object-cover rounded-3xl shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500"
                   />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 px-4 md:px-8">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight">
                Shop<span className="text-blue-600">Nest</span>
              </h1>
            </div>
            <p className="text-slate-400 leading-relaxed mb-6">
              Crafting premium experiences through curated shopping and cutting-edge technology.
            </p>
            <div className="flex gap-4">
              {['FB', 'TW', 'IG', 'LI'].map(social => (
                <a key={social} href="#" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-xs font-bold hover:bg-blue-600 hover:border-blue-600 transition-all">
                  {social}
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Explore</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Collections</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Gift Cards</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Support</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Returns</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-slate-400">
              <li>support@shopnest.com</li>
              <li>1-800-SHOP-NEST</li>
              <li>123 Blue Avenue, Creative District</li>
              <li>New York, NY 10001</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© 2024 ShopNest. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeCartItem}
      />

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setSelectedProduct(null)} />
          <div className="bg-white rounded-[40px] w-full max-w-4xl max-h-[90vh] overflow-y-auto relative z-10 flex flex-col md:flex-row animate-in zoom-in-95 duration-300 custom-scrollbar">
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-6 right-6 p-2 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors z-20"
            >
              <X size={20} />
            </button>
            
            <div className="w-full md:w-1/2 bg-slate-50 p-8 flex items-center justify-center">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-auto rounded-3xl shadow-2xl" />
            </div>
            
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-blue-100 text-blue-700 text-xs font-black uppercase px-3 py-1 rounded-full">New Arrival</span>
                <span className="text-slate-400 text-sm">• {selectedProduct.category}</span>
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-4">{selectedProduct.name}</h2>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center text-amber-400">
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                </div>
                <span className="text-slate-500 font-bold">{selectedProduct.rating} ({selectedProduct.reviews} Reviews)</span>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg mb-8">
                {selectedProduct.description} 
                <br /><br />
                Our products are meticulously tested for quality and durability, ensuring they meet the highest standards of the ShopNest brand.
              </p>
              
              <div className="mt-auto flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm font-bold uppercase mb-1">Price</p>
                  <p className="text-4xl font-black text-blue-600">${selectedProduct.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button className="p-4 rounded-2xl border border-slate-200 hover:border-blue-400 text-slate-400 hover:text-blue-600 transition-all">
                    <Heart size={24} />
                  </button>
                  <button 
                    onClick={() => {
                      addToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-blue-600/30 transition-all transform active:scale-95 flex items-center gap-2"
                  >
                    Add to Cart <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <AIShoppingAssistant />
    </div>
  );
};

export default App;
