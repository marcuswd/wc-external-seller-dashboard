"use client";

import { createContext, useContext, useState } from "react";

export interface CartItem {
  productId: number;
  productName: string;
  productImage: string;
  variationId: number;
  embalagem: string;
  price: number;
  quantity: number;
  total: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (variationId: number) => void;
  clearCart: () => void;
  total: number;
}

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (newItem: CartItem) => {
    setItems((prev) => {
      const exists = prev.find(i => i.variationId === newItem.variationId);

      if (exists) {
        return prev.map(i =>
          i.variationId === newItem.variationId
            ? {
                ...i,
                quantity: i.quantity + newItem.quantity,
                total: (i.quantity + newItem.quantity) * i.price
              }
            : i
        );
      }

      return [...prev, newItem];
    });
  };

  const removeItem = (variationId: number) => {
    setItems(prev => prev.filter(i => i.variationId !== variationId));
  };

  const clearCart = () => setItems([]);

  const total = items.reduce((sum, i) => sum + i.total, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
};
