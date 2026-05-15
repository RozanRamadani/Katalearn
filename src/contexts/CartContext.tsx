import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { CartItem, Course } from '../types';

interface CartContextType {
  items: CartItem[];
  addToCart: (course: Course) => void;
  removeFromCart: (courseId: string) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getTax: () => number;
  getTotal: () => number;
  itemCount: number;
  couponCode: string;
  setCouponCode: (code: string) => void;
  appliedDiscount: number;
  applyCoupon: (code: string) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);

  const addToCart = (course: Course) => {
    setItems(prev => {
      const existing = prev.find(item => item.course.id === course.id);
      if (existing) return prev;
      return [...prev, { course, quantity: 1 }];
    });
  };

  const removeFromCart = (courseId: string) => {
    setItems(prev => prev.filter(item => item.course.id !== courseId));
  };

  const clearCart = () => {
    setItems([]);
    setCouponCode('');
    setAppliedDiscount(0);
  };

  const getSubtotal = () => items.reduce((sum, item) => sum + item.course.price, 0);
  const getTax = () => Math.round(getSubtotal() * 0.11);
  const getTotal = () => getSubtotal() + getTax() - appliedDiscount;

  const applyCoupon = (code: string) => {
    if (code === 'BELAJAR50') {
      setAppliedDiscount(Math.round(getSubtotal() * 0.5));
      setCouponCode(code);
      return true;
    }
    if (code === 'DISKON30K') {
      setAppliedDiscount(30000);
      setCouponCode(code);
      return true;
    }
    return false;
  };

  return (
    <CartContext.Provider value={{
      items,
      addToCart,
      removeFromCart,
      clearCart,
      getSubtotal,
      getTax,
      getTotal,
      itemCount: items.length,
      couponCode,
      setCouponCode,
      appliedDiscount,
      applyCoupon,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
