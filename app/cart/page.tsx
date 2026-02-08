"use client";

import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
    const { cart, removeFromCart, totalPrice, cartCount } = useCart();

    if (cartCount === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center"
                >
                    <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
                        <ShoppingBag size={48} className="text-gray-600" />
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-4">Your cart is <span className="text-primary">empty</span></h1>
                    <p className="text-gray-400 mb-8">Looks like you haven't added any VIP apparel yet.</p>
                    <Link href="/shop" className="inline-flex items-center gap-2 bg-primary text-black font-black px-8 py-4 rounded-2xl hover:bg-yellow-400 transition-all">
                        Start Shopping <ArrowRight size={18} />
                    </Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background pt-24 pb-12 px-4">
            <div className="max-w-screen-xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-12 tracking-tighter uppercase">Your <span className="text-primary">Selection</span></h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-6">
                        {cart.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 group hover:border-primary/20 transition-colors"
                            >
                                <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-black">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-grow">
                                    <h3 className="text-xl font-bold text-white">{item.name}</h3>
                                    <p className="text-primary font-black">${item.price} x {item.quantity}</p>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="p-3 rounded-xl bg-white/5 text-gray-500 hover:text-red-400 transition-colors"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </motion.div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="lg:col-span-1">
                        <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 sticky top-32">
                            <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>
                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-gray-400">
                                    <span>Subtotal</span>
                                    <span>${totalPrice.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-400">
                                    <span>Shipping</span>
                                    <span className="text-primary font-bold">FREE</span>
                                </div>
                                <div className="pt-4 border-t border-white/10 flex justify-between text-xl font-bold text-white">
                                    <span>Total</span>
                                    <span className="text-primary">${totalPrice.toFixed(2)}</span>
                                </div>
                            </div>
                            <button className="w-full bg-primary text-black font-black py-4 rounded-2xl hover:bg-yellow-400 transition-all flex items-center justify-center gap-2">
                                Checkout Now <ArrowRight size={18} />
                            </button>
                            <p className="text-center text-xs text-gray-500 mt-6 uppercase tracking-widest font-bold">Secure VIP Checkout</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
