"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <div className="min-h-screen pt-32 pb-24 px-6 bg-background">
            <div className="max-w-7xl mx-auto">
                <motion.header
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-24"
                >
                    <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Our Heritage</span>
                    <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter">CRAFTING <span className="text-primary italic">IDENTITY</span></h1>
                    <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                        MHS STORE is not just about clothes. It's about a philosophy of excellence, a commitment to quality, and the pursuit of timeless style.
                    </p>
                </motion.header>

                {/* Section 1: The Core */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/10 group"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=800"
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                        />
                        <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="space-y-8"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-widest uppercase">The <span className="text-primary">Vision</span></h2>
                        <div className="space-y-6 text-xl text-gray-400 leading-loose">
                            <p>
                                Established in 2024, our journey began with a mission to bridge the gap between street culture and high fashion. We believe that true luxury is found in the details—the choice of thread, the weight of the fabric, and the precision of the fit.
                            </p>
                            <p>
                                Every T-shirt we produce is a testament to our dedication. We source organic cotton and premium blends to ensure that your skin feels as good as you look. This is the VIP promise.
                            </p>
                        </div>
                    </motion.div>
                </div>

                {/* Section 2: Values */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center flex-row-reverse">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="lg:order-2 relative aspect-[4/3] rounded-[3rem] overflow-hidden border border-white/10"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=800"
                            className="w-full h-full object-cover brightness-75 transition-all duration-700"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="lg:order-1 space-y-8"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-widest uppercase">Our <span className="text-primary">Soul</span></h2>
                        <p className="text-xl text-gray-400 leading-loose">
                            Transparency, sustainability, and audacity are at the heart of our operations. We work with artists and designers who challenge the status quo, ensuring that MHS STORE remains at the forefront of the style revolution.
                        </p>
                        <div className="grid grid-cols-2 gap-6 pt-8">
                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                                <span className="text-3xl font-black text-primary block mb-2">100%</span>
                                <span className="text-sm font-bold text-gray-500 uppercase">Premium Blends</span>
                            </div>
                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                                <span className="text-3xl font-black text-primary block mb-2">FREE</span>
                                <span className="text-sm font-bold text-gray-500 uppercase">VIP Shipping</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
