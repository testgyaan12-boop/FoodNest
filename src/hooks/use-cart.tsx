'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect, useRef } from 'react';
import type { CartItem, FoodItem } from '@/lib/types';
import { useToast } from './use-toast';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: FoodItem) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getItemQuantity: (itemId: string) => number;
  reorderItems: (items: CartItem[]) => void;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { toast } = useToast();
  const prevCartItemsRef = useRef<CartItem[]>([]);
  const isInitialMount = useRef(true);


  useEffect(() => {
    // Skip the toast on initial mount
    if (isInitialMount.current) {
        isInitialMount.current = false;
        prevCartItemsRef.current = cartItems;
        return;
    }

    const prevItems = prevCartItemsRef.current;
    
    // Check for added items
    cartItems.forEach(currentItem => {
        const prevItem = prevItems.find(p => p.item.id === currentItem.item.id);
        // Only toast for brand new items, not quantity changes
        if (!prevItem) {
            toast({
                title: 'Added to cart',
                description: `${currentItem.item.name} has been added to your cart.`,
            });
        }
    });

    // Check for removed items
    prevItems.forEach(prevItem => {
        const currentItem = cartItems.find(c => c.item.id === prevItem.item.id);
        if (!currentItem) {
            toast({
                variant: 'destructive',
                title: 'Removed from cart',
                description: `${prevItem.item.name} has been removed from your cart.`,
            });
        }
    });

    prevCartItemsRef.current = cartItems;
  }, [cartItems, toast]);


  const addToCart = (item: FoodItem) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((ci) => ci.item.id === item.id);
      if (existingItem) {
        return prevItems.map((ci) =>
          ci.item.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prevItems, { item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCartItems((prevItems) => prevItems.filter((ci) => ci.item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
    } else {
      setCartItems((prevItems) =>
        prevItems.map((ci) =>
          ci.item.id === itemId ? { ...ci, quantity } : ci
        )
      );
    }
  };
  
  const getItemQuantity = (itemId: string) => {
    const item = cartItems.find(ci => ci.item.id === itemId);
    return item ? item.quantity : 0;
  }

  const reorderItems = (itemsToReorder: CartItem[]) => {
    setCartItems(prevItems => {
        const newCartItems = [...prevItems];
        itemsToReorder.forEach(itemToReorder => {
            const existingItemIndex = newCartItems.findIndex(ci => ci.item.id === itemToReorder.item.id);
            if (existingItemIndex > -1) {
                newCartItems[existingItemIndex].quantity += itemToReorder.quantity;
            } else {
                newCartItems.push(itemToReorder);
            }
        });
        return newCartItems;
    });
    toast({
        title: "Items Added to Cart",
        description: "Your previous order has been added to the cart for you to edit."
    })
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartTotal = cartItems.reduce(
    (total, ci) => total + ci.item.price * ci.quantity,
    0
  );

  const cartCount = cartItems.reduce((count, ci) => count + ci.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getItemQuantity,
        reorderItems,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
