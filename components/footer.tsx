// components/Footer.tsx
import { Instagram, Facebook, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Kolom 1: Info Toko */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4 flex items-center gap-2">
               <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center text-white text-xs">WF</div>
               Warung Frozen
            </h3>
            <p className="text-sm leading-relaxed">
              Menyediakan berbagai produk makanan frozen berkualitas dengan harga terjangkau untuk keluarga Indonesia.
            </p>
          </div>

          {/* Kolom 2: Menu */}
          <div>
            <h4 className="text-white font-semibold mb-4">Menu</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400">Beranda</a></li>
              <li><a href="#" className="hover:text-blue-400">Produk</a></li>
              <li><a href="#" className="hover:text-blue-400">Kerjasama</a></li>
              <li><a href="#" className="hover:text-blue-400">Lacak Pesanan</a></li>
            </ul>
          </div>

          {/* Kolom 3: Kategori */}
          <div>
            <h4 className="text-white font-semibold mb-4">Kategori</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400">Nugget</a></li>
              <li><a href="#" className="hover:text-blue-400">Sosis</a></li>
              <li><a href="#" className="hover:text-blue-400">Beef</a></li>
              <li><a href="#" className="hover:text-blue-400">Seafood</a></li>
            </ul>
          </div>

          {/* Kolom 4: Hubungi Kami */}
          <div>
            <h4 className="text-white font-semibold mb-4">Hubungi Kami</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3"><Phone size={16}/> +62 812-3456-7890</li>
              <li className="flex items-center gap-3"><Mail size={16}/> info@warungfrozen.com</li>
              <li className="flex items-start gap-3"><MapPin size={16} className="mt-1"/> Jl. Raya Frozen No. 123, Jakarta Selatan</li>
            </ul>
            <div className="flex gap-4 mt-6">
                <Instagram className="w-5 h-5 hover:text-blue-400 cursor-pointer"/>
                <Facebook className="w-5 h-5 hover:text-blue-400 cursor-pointer"/>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 text-center text-sm">
          &copy; 2024 Warung Frozen. All rights reserved.
        </div>
      </div>
    </footer>
  );
}