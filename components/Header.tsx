
import React from 'react';
import { ShoppingCart, Search, User, Menu } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onCartClick, searchQuery, onSearchChange }) => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-blue-100 px-4 md:px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <button className="md:hidden text-slate-600">
          <Menu size={24} />
        </button>
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-blue-900 hidden sm:block">
            Shop<span className="text-blue-600">Nest</span>
          </h1>
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-8 font-medium text-slate-600">
        <a href="#" className="hover:text-blue-600 transition-colors">Shop</a>
        <a href="#" className="hover:text-blue-600 transition-colors">Categories</a>
        <a href="#" className="hover:text-blue-600 transition-colors">New Arrivals</a>
        <a href="#" className="hover:text-blue-600 transition-colors">Deals</a>
      </nav>

      <div className="flex items-center gap-4 sm:gap-6">
        <div className="hidden sm:flex items-center bg-slate-50 border border-slate-200 rounded-full px-4 py-2 w-48 lg:w-64 focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-100 transition-all">
          <Search size={18} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="bg-transparent border-none outline-none ml-2 text-sm w-full placeholder:text-slate-400"
          />
        </div>
        
        <button className="text-slate-600 hover:text-blue-600 transition-colors relative" aria-label="User Profile">
          <User size={22} />
        </button>

        <button 
          onClick={onCartClick}
          className="text-slate-600 hover:text-blue-600 transition-colors relative" 
          aria-label="Shopping Cart"
        >
          <ShoppingCart size={22} />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
