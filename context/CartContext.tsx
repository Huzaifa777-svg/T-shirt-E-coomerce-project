"use client";

import React, { createContext, useContext, useState } from "react";

type CartItem = {
    id: string;
    name: string;
    price: number;
    image: string;
    quantity: number;
    size?: string;
    imageUrl?: string;
};

type Product = {
    id: string | number;
    name: string;
    price: number;
    image?: string;
    imageUrl?: string;
    img?: string;
    size?: string;
};

type CartContextType = {
    cart: CartItem[];
    items: CartItem[];
    addToCart: (product: Product) => void;
    addItem: (product: Product) => void;
    removeFromCart: (id: string) => void;
    removeItem: (id: string, size?: string) => void;
    clearCart: () => void;
    cartCount: number;
    totalPrice: number;
    cartTotal: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [cart, setCart] = useState<CartItem[]>([]);

    const addToCart = (product: Product) => {
        setCart((prev) => {
            const id = String(product.id);
            const existing = prev.find((item) => item.id === id && item.size === product.size);
            if (existing) {
                return prev.map((item) =>
                    (item.id === id && item.size === product.size) ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, {
                id,
                name: product.name,
                price: product.price,
                size: product.size,
                quantity: 1,
                image: product.imageUrl || product.image || product.img || ""
            }];
        });
    };

    const addItem = addToCart;

    const removeFromCart = (id: string) => {
        setCart((prev) => prev.filter((item) => item.id !== id));
    };

    const removeItem = (id: string, size?: string) => {
        setCart((prev) => prev.filter((item) => !(item.id === id && item.size === size)));
    };

    const clearCart = () => setCart([]);

    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

    return (
        <CartContext.Provider value={{
            cart,
            items: cart,
            addToCart,
            addItem,
            removeFromCart,
            removeItem,
            clearCart,
            cartCount,
            totalPrice,
            cartTotal: totalPrice
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart must be used within a CartProvider");
    return context;
};
