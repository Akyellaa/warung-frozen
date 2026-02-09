// components/Navbar.tsx
"use client";

import Link from "next/link";
import { ShoppingCart, Search } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";

export default function Navbar() {
  const cartItems = useCartStore((state) => state.items);

  return (
    <nav className="fixed top-0 w-full bg-white text-slate-800 z-50 shadow-sm border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center gap-8">
          
          {/* 1. Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white font-bold">WF</div>
            <span className="text-xl font-bold text-slate-900">Warung <span className="text-blue-500">Frozen</span></span>
          </Link>

          {/* 2. Menu Link */}
          <div className="hidden md:flex space-x-6 text-sm font-medium text-slate-600">
            <Link href="/" className="hover:text-blue-500 transition">Beranda</Link>
            <Link href="/catalog" className="hover:text-blue-500 transition">Produk</Link>
            <Link href="/partnership" className="hover:text-blue-500 transition">Kerjasama</Link>
            <Link href="/track-order" className="hover:text-blue-500 transition">Lacak Pesanan</Link>
          </div>

          {/* 3. Search Bar (Sesuai Gambar) */}
          <div className="hidden md:flex flex-1 max-w-md relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <Search size={18} />
            </span>
            <input 
                type="text" 
                placeholder="Cari produk..." 
                className="w-full bg-slate-50 border border-slate-200 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* 4. Cart & Login Button */}
          <div className="flex items-center space-x-4">
            <Link href="/cart" className="relative text-slate-600 hover:text-blue-500">
              <ShoppingCart className="w-6 h-6" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </Link>
            <Link href="/login" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-semibold transition">
              Masuk
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}