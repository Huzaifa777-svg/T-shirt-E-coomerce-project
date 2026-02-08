"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowRight, Star, Shield, Zap, Globe, ShoppingBag, TrendingUp, Award, Layers } from "lucide-react";

interface Product {
  id: number;
  name: string;
  price: number;
  img: string;
  tag: string;
  featured: boolean;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const storedProducts = localStorage.getItem("mhs_products");
    if (storedProducts) {
      const allProducts: Product[] = JSON.parse(storedProducts);
      // Show only featured products on home page
      setProducts(allProducts.filter((p: Product) => p.featured).slice(0, 6));
    } else {
      const initialProducts = [
        { id: 1, name: "Midnight Phantom", price: 185, img: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=600", tag: "Hot", featured: true },
        { id: 2, name: "Gold Standard", price: 195, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600", tag: "Exclusive", featured: true },
        { id: 3, name: "Obsidian Core", price: 210, img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600", tag: "New", featured: true },
        { id: 4, name: "Vanguard Tech", price: 175, img: "https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=600", tag: "Limited", featured: true },
        { id: 5, name: "Luxe Minimalist", price: 160, img: "https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=600", tag: "Hot", featured: true },
        { id: 6, name: "Eclipse Edition", price: 250, img: "https://images.unsplash.com/photo-1583743814966-8936f5b721fa?q=80&w=600", tag: "VIP Only", featured: true },
      ];
      setProducts(initialProducts);
      localStorage.setItem("mhs_products", JSON.stringify(initialProducts));
    }
  }, []);
  return (
    <div className="min-h-screen bg-background overflow-x-hidden relative">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[150px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-primary/10 blur-[120px] rounded-full"></div>
      </div>

      {/* Hero Section */}
      <section className="min-h-[90vh] flex flex-col items-center justify-center text-center px-4 relative z-20 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-6xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-10"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping"></span>
            Heritage Collection 2024
          </motion.div>

          <h1 className="text-6xl md:text-[9rem] font-black text-white tracking-tighter mb-8 leading-[0.8] uppercase">
            ELEVATE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-primary bg-[length:200%_auto] animate-text-shimmer italic">
              YOU
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto font-medium leading-relaxed">
            Where luxury meets the pavement. Experience the pinnacle <br className="hidden md:block" />
            of premium streetwear designed for the boldest creators.
          </p>

          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            <Link
              href="/shop"
              className="group relative inline-flex items-center justify-center px-16 py-7 text-xl font-black text-black bg-primary rounded-2xl transition-all duration-500 hover:scale-105 hover:shadow-[0_20px_60px_rgba(255,191,0,0.4)] active:scale-95"
            >
              ACCESS COLLECTION
              <ArrowRight className="ml-4 w-7 h-7 group-hover:translate-x-3 transition-transform" />
            </Link>

            <Link
              href="/about"
              className="group text-white hover:text-primary font-bold tracking-[0.3em] uppercase transition-all flex items-center gap-6"
            >
              The Story <span className="w-12 h-[2px] bg-white/20 group-hover:w-20 group-hover:bg-primary transition-all"></span>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Marquee - Brighter & Bolder */}
      <div className="bg-primary py-8 overflow-hidden border-y-4 border-black/5 shadow-2xl relative z-30">
        <motion.div
          animate={{ x: [0, -1800] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex gap-16 items-center"
        >
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex gap-16 items-center shrink-0">
              <span className="text-4xl md:text-6xl font-black text-black tracking-tighter uppercase italic">MHS WORLDWIDE</span>
              <Layers size={45} className="text-black/80" />
              <span className="text-4xl md:text-6xl font-black text-black tracking-tighter uppercase italic">ELITE STATUS</span>
              <TrendingUp size={45} className="text-black/80" />
            </div>
          ))}
        </motion.div>
      </div>

      {/* NEW: Contrast Gallery Section */}
      <section className="py-24 bg-zinc-50 relative z-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div className="space-y-4">
                <span className="text-primary font-black uppercase tracking-widest text-sm">Design Philosophy</span>
                <h2 className="text-7xl md:text-9xl font-black text-zinc-900 tracking-tighter leading-[0.85] uppercase">
                  STREET <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 to-zinc-400">COUTURE</span>
                </h2>
              </div>
              <p className="text-zinc-500 text-2xl font-medium leading-relaxed max-w-xl">
                Our pieces are crafted in limited quantities to maintain exclusivity. Each garment undergoes a 12-point quality inspection before being admitted to our vault.
              </p>
              <div className="flex gap-10 pt-4">
                <div className="text-center">
                  <p className="text-5xl font-black text-zinc-900 leading-none mb-2">12k+</p>
                  <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">Global Members</p>
                </div>
                <div className="w-[2px] h-16 bg-zinc-200"></div>
                <div className="text-center">
                  <p className="text-5xl font-black text-zinc-900 leading-none mb-2">100%</p>
                  <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">Organic Craft</p>
                </div>
              </div>
            </motion.div>

            <div className="relative group">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="rounded-[4rem] overflow-hidden shadow-2xl relative z-10 aspect-[4/5]"
              >
                <img src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800" alt="Showcase" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/10 transition-opacity group-hover:opacity-0"></div>
              </motion.div>
              <div className="absolute -bottom-10 -right-10 w-full h-full border-[10px] border-primary/20 rounded-[4rem] -z-10 group-hover:translate-x-5 group-hover:translate-y-5 transition-transform duration-500"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 bg-background relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-10">
            <div className="max-w-3xl">
              <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter uppercase mb-6 leading-none">Why Choose <span className="text-primary italic">MHS</span></h2>
              <p className="text-gray-400 text-xl font-medium leading-relaxed">Built for those who demand excellence in every fiber. Our foundation rests on three pillars of dominance.</p>
            </div>
            <div className="bg-white/5 p-4 rounded-3xl border border-white/10 hidden lg:block">
              <Award size={48} className="text-primary" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Quantum Security", desc: "Encryption for your private acquisitions and VIP data.", icon: Shield },
              { title: "Mach Pulse", desc: "Priority dispatch within 6 hours for our inner circle.", icon: Zap },
              { title: "Prime Fibers", desc: "Global sourcing of rare textiles for unparalleled comfort.", icon: Globe }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group p-14 rounded-[3.5rem] bg-white/[0.04] border-2 border-white/[0.05] hover:border-primary/50 hover:bg-white/[0.08] transition-all transform hover:-translate-y-3"
              >
                <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all mb-10 shadow-lg">
                  <item.icon size={36} />
                </div>
                <h3 className="text-3xl font-black text-white mb-6 uppercase tracking-tighter">{item.title}</h3>
                <p className="text-gray-400 text-lg font-medium leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section className="py-24 bg-black relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-32 gap-12 text-center md:text-left">
            <div>
              <span className="text-primary font-black uppercase tracking-[0.5em] text-xs mb-6 block">Current Drop</span>
              <h2 className="text-7xl md:text-9xl font-black text-white tracking-tighter leading-none mb-4 uppercase">SIGNATURE</h2>
              <p className="text-gray-500 text-2xl font-medium">Handcrafted. Limited. Legendary.</p>
            </div>
            <Link href="/shop" className="px-14 py-6 bg-white/5 border-2 border-primary/20 hover:border-primary rounded-full text-white font-black uppercase tracking-widest text-sm transition-all hover:bg-primary hover:text-black">
              Discover All
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
            {products.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="relative aspect-[3/4] rounded-[4rem] overflow-hidden bg-white/5 mb-10 border-2 border-white/[0.05] group-hover:border-primary/50 transition-all duration-700 shadow-2xl">
                  <img src={product.img} alt={product.name} className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" />

                  <div className="absolute top-8 left-8">
                    <span className="px-5 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[10px] font-black uppercase tracking-widest">
                      {product.tag}
                    </span>
                  </div>

                  <div className="absolute inset-x-8 bottom-8 flex flex-col gap-4 translate-y-32 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                    <button className="w-full py-6 bg-primary text-black font-black rounded-[2rem] active:scale-95 transition-transform flex items-center justify-center gap-4 text-xl shadow-[0_15px_40px_rgba(255,191,0,0.5)]">
                      <ShoppingBag size={26} fill="currentColor" /> ADD TO BAG
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-start px-4">
                  <div>
                    <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-2">{product.name}</h3>
                    <p className="text-gray-500 font-bold uppercase text-xs tracking-widest">MHS / Heritage Series</p>
                  </div>
                  <div className="text-right">
                    <span className="text-4xl font-black text-primary leading-none block mb-1">${product.price}</span>
                    <div className="flex justify-end gap-1">
                      {[...Array(5)].map((_, i) => <Star key={i} size={10} className="text-primary fill-primary" />)}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}