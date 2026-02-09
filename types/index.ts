// types/index.ts

export type Product = {
  id: string;
  name: string;
  category: 'nugget' | 'sosis' | 'beef' | 'lainnya';
  price: number;
  image: string;
  stock: number;
  description: string;
};

export type CartItem = Product & {
  quantity: number;
};

export type OrderStatus = 'pending' | 'process' | 'shipped' | 'done';