"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Star } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";

interface Product {
    id: number;
    name: string;
    price: number;
    img: string;
    image?: string;
    rating?: number;
    tag: string;
    featured: boolean;
}

export default function Shop() {
    const [products, setProducts] = useState<Product[]>([]);
    const { addToCart } = useCart();

    useEffect(() => {
        const storedProducts = localStorage.getItem("mhs_products");
        if (storedProducts) {
            setProducts(JSON.parse(storedProducts));
        } else {
            // Initial Seed Data if localStorage is empty
            const initialProducts = [
                { id: 1, name: "Midnight Stealth Tee", price: 45, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800", rating: 5, tag: "Exclusive", featured: true },
                { id: 2, name: "Golden Aura Oversized", price: 55, img: "https://images.unsplash.com/photo-1583743814966-8936f5b721fa?q=80&w=800", rating: 4.8, tag: "Hot", featured: true },
                { id: 3, name: "Obsidian Signature", price: 60, img: "https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=800", rating: 5, tag: "New", featured: true },
                { id: 4, name: "Vanguard Techwear", price: 75, img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800", rating: 4.9, tag: "Limited", featured: true },
                { id: 5, name: "Luxe Minimalist", price: 40, img: "https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=800", rating: 4.7, tag: "Hot", featured: true },
                { id: 6, name: "Eclipse Black Edition", price: 50, img: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800", rating: 5, tag: "VIP Only", featured: true },
            ];
            setProducts(initialProducts);
            localStorage.setItem("mhs_products", JSON.stringify(initialProducts));
        }
    }, []);

    return (
        <div className="min-h-screen bg-background pt-32 pb-12 px-4">
            <div className="max-w-screen-xl mx-auto">
                <header className="mb-16 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div>
                        <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Summer Drop '24</span>
                        <h1 className="text-5xl md:text-7xl font-black text-white mb-4 uppercase tracking-tighter">
                            THE <span className="text-primary italic">VAULT</span>
                        </h1>
                        <p className="text-gray-500 font-medium">Exclusive pieces curated for the elite mindset.</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="bg-white/5 p-1 rounded-2xl border border-white/10 flex">
                            <button className="px-6 py-2 bg-primary text-black font-black rounded-xl text-xs uppercase transition-all">All</button>
                            <button className="px-6 py-2 text-white/40 hover:text-white font-black text-xs uppercase transition-all">Limited</button>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
                    {products.map((product, idx) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="group"
                        >
                            <div className="relative aspect-[4/5] w-full overflow-hidden bg-white/5 rounded-[3rem] border border-white/10 group-hover:border-primary/40 transition-all duration-500 shadow-2xl">
                                <img
                                    src={product.img || product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-6 right-6 bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
                                    <Star size={12} className="text-primary fill-primary" />
                                    <span className="text-xs font-black text-white tracking-widest">{product.rating || 5}</span>
                                </div>
                                <div className="absolute top-6 left-6">
                                    <span className="bg-primary/90 backdrop-blur-sm text-black text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest">
                                        {product.tag || 'New Drop'}
                                    </span>
                                </div>
                                <div className="absolute inset-x-6 bottom-6 translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                    <button
                                        onClick={() => addToCart({ ...product, image: product.img || product.image })}
                                        className="w-full bg-white text-black font-black py-5 rounded-2xl hover:bg-primary transition-all flex items-center justify-center gap-3 text-sm shadow-xl active:scale-95"
                                    >
                                        <ShoppingCart size={18} fill="currentColor" />
                                        ADD TO BAG
                                    </button>
                                </div>
                            </div>

                            <div className="mt-8 px-4 flex justify-between items-start">
                                <div>
                                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter group-hover:text-primary transition-colors">{product.name}</h3>
                                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-1">MHS Signature Series</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-3xl font-black text-white italic tracking-tighter">${product.price}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
