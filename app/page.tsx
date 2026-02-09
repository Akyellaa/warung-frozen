// app/page.tsx
"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/footer";
import { products } from "@/lib/data";
import { useCartStore } from "@/store/useCartStore";
import { motion } from "framer-motion";
import { ShoppingCart, ArrowRight, Star, Truck, ShieldCheck, CreditCard } from "lucide-react";

export default function Home() {
  const addToCart = useCartStore((state) => state.addToCart);

  // Animasi Varian (Framer Motion)
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 bg-gradient-to-r from-slate-900 to-slate-800 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
            {/* Background Pattern Dummy */}
            <Image 
                src="https://images.unsplash.com/photo-1625937751876-4515cd8e7752?auto=format&fit=crop&q=80"
                alt="Background" fill className="object-cover"
            />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center">
          <motion.div 
            initial="hidden" animate="visible" variants={fadeInUp}
            className="md:w-1/2 text-white"
          >
            <div className="inline-block bg-white/10 px-4 py-1 rounded-full text-sm font-medium mb-6 backdrop-blur-sm border border-white/20">
               ✨ Produk Frozen Berkualitas
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Warung <span className="text-blue-400">Frozen</span>
            </h1>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-lg">
              Menyediakan berbagai produk makanan frozen berkualitas tinggi dengan harga terjangkau. Nugget, sosis, beef slice, dan masih banyak lagi!
            </p>
            <div className="flex gap-4">
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition shadow-lg shadow-orange-500/30 flex items-center gap-2">
                <ShoppingCart size={20}/> Belanja Sekarang
              </button>
              <input type="text" placeholder="Cari Sosis..." className="px-4 py-3 rounded-lg text-slate-800 focus:outline-none w-60 hidden md:block" />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}
            className="md:w-1/2 mt-10 md:mt-0 relative"
          >
             {/* Gambar Hero Dummy */}
             <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
                <Image 
                    src="/hero.jpg" 
                    alt="Frozen Food Hero" fill className="object-cover"
                />
             </div>
          </motion.div>
        </div>
      </section>

      {/* 2. KATEGORI SECTION */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Kategori Produk</h2>
            <p className="text-slate-500 mb-10">Pilih kategori favorit Anda</p>
            
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                {['Nugget', 'Sosis', 'Beef', 'Seafood', 'Dimsum', 'Lainnya'].map((item, idx) => (
                    <motion.div 
                        key={idx} whileHover={{ y: -5 }} 
                        className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition cursor-pointer border border-slate-100 flex flex-col items-center gap-3"
                    >
                        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-2xl">
                            {idx === 0 ? '🍗' : idx === 1 ? '🌭' : idx === 2 ? '🥩' : idx === 3 ? '🍤' : idx === 4 ? '🥟' : '🍱'}
                        </div>
                        <span className="font-medium text-slate-700">{item}</span>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* 3. PRODUK UNGGULAN */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-10">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-2">Produk Unggulan</h2>
                    <p className="text-slate-500">Produk terlaris pilihan pelanggan</p>
                </div>
                <a href="#" className="text-blue-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                    Lihat Semua <ArrowRight size={18} />
                </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                {products.map((product) => (
                    <div key={product.id} className="bg-white border border-slate-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 group">
                        {/* Image */}
                        <div className="relative h-64 bg-slate-100 p-4 flex items-center justify-center">
                            <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-105 transition duration-500" />
                            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-700 shadow-sm">
                                {product.category.toUpperCase()}
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-5">
                            <h3 className="font-bold text-slate-900 text-lg mb-1 truncate">{product.name}</h3>
                            <p className="text-slate-400 text-sm mb-4">500g</p>
                            
                            <div className="flex items-center justify-between">
                                <span className="text-blue-600 font-bold text-lg">
                                    Rp {product.price.toLocaleString("id-ID")}
                                </span>
                                <button 
                                    onClick={() => addToCart(product)}
                                    className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-500/30 active:scale-95"
                                >
                                    <ShoppingCart size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 4. MENGAPA WARUNG FROZEN (Why Us) */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-12">Mengapa Warung Frozen?</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                    { title: "Produk Segar Beku", icon: <Star />, desc: "Disimpan dalam suhu optimal." },
                    { title: "Pengiriman Cepat", icon: <Truck />, desc: "Same-day delivery area Jakarta." },
                    { title: "Kualitas Terjamin", icon: <ShieldCheck />, desc: "Bersertifikasi Halal & BPOM." },
                    { title: "Belanja Mudah", icon: <CreditCard />, desc: "Banyak metode pembayaran." }
                ].map((feature, idx) => (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }} 
                        whileInView={{ opacity: 1, y: 0 }} 
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        key={idx} 
                        className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition text-center"
                    >
                        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
                            {feature.icon}
                        </div>
                        <h3 className="font-bold text-slate-900 mb-2">{feature.title}</h3>
                        <p className="text-slate-500 text-sm">{feature.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* 5. CTA KERJASAMA */}
      <section className="py-20 bg-blue-600 relative overflow-hidden">
         <div className="max-w-4xl mx-auto px-4 text-center relative z-10 text-white">
            <h2 className="text-3xl font-bold mb-4">Tertarik untuk Kerjasama?</h2>
            <p className="text-blue-100 mb-8 text-lg">
                Kami membuka kesempatan kerjasama untuk restoran, katering, hotel, dan bisnis kuliner lainnya. Dapatkan harga khusus!
            </p>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold transition shadow-lg shadow-orange-600/20 inline-flex items-center gap-2">
                Ajukan Kerjasama <ArrowRight size={20}/>
            </button>
         </div>
         {/* Dekorasi Background */}
         <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
         <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/20 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
      </section>

      <Footer />
    </main>
  );
}