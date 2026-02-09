// lib/data.ts
import { Product } from "@/types";

export const products: Product[] = [
  {
    id: "1",
    name: "Nugget Ayam Crispy",
    category: "nugget",
    price: 35000,
    stock: 50,
    // Gambar Nugget baru
    image: "/download.jpg", 
    description: "Nugget ayam renyah, favorit keluarga.",
  },
  {
    id: "2",
    name: "Sosis Sapi Premium",
    category: "sosis",
    price: 45000,
    stock: 30,
    // Gambar Sosis baru (Bratwurst vibe)
    image: "/sosis.png",
    description: "Sosis sapi premium cocok untuk bakar.",
  },
  {
    id: "3",
    name: "US Beef Slice 500g",
    category: "beef",
    price: 65000,
    stock: 20,
    // Gambar Daging Slice baru
    image: "/beefslice.jpeg",
    description: "Daging sapi iris tipis untuk shabu-shabu.",
  },
  {
    id: "4",
    name: "Udang Beku Segar",
    category: "lainnya",
    price: 75000,
    stock: 15,
    // Gambar Udang
    image: "/istockphoto-962642514-1024x1024.jpg",
    description: "Udang windu segar yang dibekukan langsung.",
  },
];