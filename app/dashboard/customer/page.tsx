"use client";

import { motion } from "framer-motion";
import { Bell, ShoppingBag, Heart, User, ArrowRight, Star } from "lucide-react";

import { useState, useEffect } from "react";

export default function CustomerDashboard() {
    const [isEditing, setIsEditing] = useState(false);
    const [userName, setUserName] = useState("VIP Member");
    const [email, setEmail] = useState("customer@example.com");
    const [pass, setPass] = useState("••••••••");
    const [pic, setPic] = useState<string | null>(null);

    useEffect(() => {
        const userData = JSON.parse(localStorage.getItem("mhs_user") || "{}");
        if (userData.name) setUserName(userData.name);
        if (userData.email) setEmail(userData.email);
        if (userData.pic) setPic(userData.pic);
    }, []);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPic(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleProfileUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        // Sync with mock session for Navbar
        const userData = JSON.parse(localStorage.getItem("mhs_user") || "{}");
        localStorage.setItem("mhs_user", JSON.stringify({ ...userData, name: userName, email: email, pic: pic }));
        setIsEditing(false);
        alert("Profile Updated Successfully!");
    };

    return (
        <div className="min-h-screen bg-background pt-24 pb-12 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-4xl font-bold text-white tracking-tighter uppercase">Welcome, <span className="text-primary">{userName}</span></h1>
                        <p className="text-gray-400">Here's the latest update on your exclusive lifestyle.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsEditing(!isEditing)}
                            className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-white hover:border-primary transition-all font-bold"
                        >
                            {isEditing ? "View Updates" : "Edit Profile"}
                        </button>
                        <div className="relative">
                            <Bell size={24} className="text-gray-400 hover:text-primary cursor-pointer transition-colors" />
                            <span className="absolute -top-1 -right-1 bg-primary w-2 h-2 rounded-full"></span>
                        </div>
                    </div>
                </header>

                {isEditing ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-w-2xl mx-auto p-12 rounded-[3rem] bg-white/5 border border-primary/20 backdrop-blur-xl"
                    >
                        <h2 className="text-3xl font-bold text-white mb-8 text-center tracking-tighter uppercase">Update Your <span className="text-primary">VIP Status</span></h2>
                        <form className="space-y-6" onSubmit={handleProfileUpdate}>
                            <div className="flex flex-col items-center mb-8">
                                <div className="w-32 h-32 rounded-full bg-primary/10 border-2 border-primary mb-4 flex items-center justify-center overflow-hidden">
                                    {pic ? <img src={pic} alt="profile" className="w-full h-full object-cover" /> : <User size={60} className="text-primary" />}
                                </div>
                                <div className="relative group/file">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileUpload}
                                        className="absolute inset-0 opacity-0 cursor-pointer z-10"
                                    />
                                    <button type="button" className="text-primary font-bold text-sm bg-primary/10 px-6 py-2.5 rounded-full border border-primary/20 hover:bg-primary hover:text-black transition-all">
                                        Change Picture
                                    </button>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs text-gray-500 uppercase font-bold ml-1">Full Name</label>
                                    <input
                                        type="text"
                                        value={userName}
                                        onChange={(e) => setUserName(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-primary transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs text-gray-500 uppercase font-bold ml-1">Email Address</label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-primary transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs text-gray-500 uppercase font-bold ml-1">New Password</label>
                                    <input
                                        type="password"
                                        value={pass}
                                        onChange={(e) => setPass(e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-primary transition-all"
                                    />
                                </div>
                            </div>
                            <button className="w-full bg-primary text-black font-black py-5 rounded-2xl hover:bg-yellow-400 transition-all mt-6 uppercase tracking-widest">
                                Update My Profile
                            </button>
                        </form>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        {/* Sidebar / Profile Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="lg:col-span-1 space-y-6"
                        >
                            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 text-center">
                                <div className="w-24 h-24 rounded-full bg-primary/20 border-2 border-primary mx-auto mb-4 flex items-center justify-center overflow-hidden">
                                    {pic ? <img src={pic} alt="Profile" className="w-full h-full object-cover" /> : <User size={40} className="text-primary" />}
                                </div>
                                <h3 className="text-xl font-bold text-white">{userName}</h3>
                                <p className="text-sm text-primary font-bold uppercase tracking-widest">Diamond Member</p>
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="mt-6 w-full py-3 bg-white/5 border border-white/10 rounded-2xl text-sm text-gray-400 hover:bg-white/10 transition-all"
                                >
                                    Edit Profile
                                </button>
                            </div>

                            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-4">
                                <button className="w-full flex items-center gap-3 text-white hover:text-primary transition-colors p-2">
                                    <ShoppingBag size={20} /> My Orders
                                </button>
                                <button className="w-full flex items-center gap-3 text-white hover:text-primary transition-colors p-2">
                                    <Heart size={20} /> Wishlist
                                </button>
                            </div>
                        </motion.div>

                        {/* Main Feed */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="lg:col-span-3 space-y-8"
                        >
                            {/* Latest Update Banner */}
                            <div className="relative p-10 rounded-[2.5rem] bg-gradient-to-r from-primary/20 to-transparent border border-white/10 overflow-hidden">
                                <div className="relative z-10 max-w-md">
                                    <h2 className="text-3xl font-bold text-white mb-2">New Drop: Summer Elite</h2>
                                    <p className="text-gray-400 mb-6">Our most anticipated collection is now live. As a VIP member, you get early access and 15% discount.</p>
                                    <button className="bg-primary text-black font-black px-6 py-3 rounded-xl hover:bg-yellow-400 transition-all flex items-center gap-2">
                                        Explore Collection <ArrowRight size={16} />
                                    </button>
                                </div>
                                <div className="absolute top-0 right-0 h-full w-1/2 bg-white/5 skew-x-12 translate-x-1/2 -z-10 blur-3xl"></div>
                            </div>

                            {/* Grid for Recent Activity or Recommendations */}
                            <div>
                                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                                    <Star size={20} className="text-primary fill-primary" /> Recommended For You
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {[
                                        { name: "Eclipse Mesh Tee", price: "$49", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=400" },
                                        { name: "Phantom Tech Hoodie", price: "$89", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=400" },
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-4 p-4 rounded-3xl bg-white/5 border border-white/10 group hover:border-primary/30 transition-colors">
                                            <div className="w-20 h-20 rounded-2xl overflow-hidden bg-black flex-shrink-0">
                                                <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                            </div>
                                            <div className="flex-grow">
                                                <h4 className="font-bold text-white">{item.name}</h4>
                                                <p className="text-primary text-sm font-black">{item.price}</p>
                                            </div>
                                            <button className="p-3 rounded-xl bg-white/5 text-gray-400 hover:text-white transition-colors">
                                                <ShoppingBag size={18} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </div>
        </div>
    );
}

