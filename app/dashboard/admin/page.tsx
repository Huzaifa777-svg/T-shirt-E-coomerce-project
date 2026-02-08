"use client";

import { motion } from "framer-motion";
import { Plus, Trash2, Package, TrendingUp, Users, Settings, Star } from "lucide-react";
import { useState, useEffect } from "react";

interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
    img: string;
    rating: number;
    tag: string;
    featured: boolean;
}

export default function AdminDashboard() {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        const storedProducts = localStorage.getItem("mhs_products");
        if (storedProducts) {
            const data: Product[] = JSON.parse(storedProducts);
            // Ensure all products have a featured property
            setProducts(data.map((p: Product) => ({ ...p, featured: p.featured ?? true })));
        } else {
            // Initial Seed Data
            const initialProducts = [
                { id: 1, name: "Midnight Stealth Tee", price: 45, stock: 120, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800", rating: 5, tag: "Exclusive", featured: true },
                { id: 2, name: "Golden Aura Oversized", price: 55, stock: 85, img: "https://images.unsplash.com/photo-1583743814966-8936f5b721fa?q=80&w=800", rating: 4.8, tag: "Hot", featured: true },
                { id: 3, name: "Obsidian Signature", price: 60, stock: 50, img: "https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=800", rating: 5, tag: "New", featured: true },
                { id: 4, name: "Vanguard Techwear", price: 75, stock: 30, img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800", rating: 4.9, tag: "Limited", featured: true },
                { id: 5, name: "Luxe Minimalist", price: 40, stock: 100, img: "https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=800", rating: 4.7, tag: "Hot", featured: true },
                { id: 6, name: "Eclipse Black Edition", price: 50, stock: 15, img: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800", rating: 5, tag: "VIP Only", featured: true },
            ];
            setProducts(initialProducts);
            localStorage.setItem("mhs_products", JSON.stringify(initialProducts));
        }

        // Load admin profile
        const userData = JSON.parse(localStorage.getItem("mhs_user") || "{}");
        if (userData.name) setAdminName(userData.name);
        if (userData.pic) setAdminPic(userData.pic);
    }, []);

    const [newName, setNewName] = useState("");
    const [newPrice, setNewPrice] = useState("");
    const [newImage, setNewImage] = useState<string | null>(null);
    const [newFeatured, setNewFeatured] = useState(false);

    const [isEditing, setIsEditing] = useState(false);
    const [adminName, setAdminName] = useState("Admin");
    const [adminPass, setAdminPass] = useState("1234");
    const [adminPic, setAdminPic] = useState<string | null>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'profile' | 'product') => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (type === 'profile') setAdminPic(reader.result as string);
                else setNewImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const addProduct = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newName || !newPrice) return;
        const newProd = {
            id: Date.now(),
            name: newName,
            price: parseFloat(newPrice),
            stock: 100,
            img: newImage || "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600",
            rating: 5,
            tag: "New Arrival",
            featured: newFeatured
        };
        const updatedProducts = [...products, newProd];
        setProducts(updatedProducts);
        localStorage.setItem("mhs_products", JSON.stringify(updatedProducts));
        setNewName("");
        setNewPrice("");
        setNewImage(null);
        setNewFeatured(false);
        alert("Product Added Successfully!");
    };

    const toggleFeatured = (id: number) => {
        const updatedProducts = products.map(p =>
            p.id === id ? { ...p, featured: !p.featured } : p
        );
        setProducts(updatedProducts);
        localStorage.setItem("mhs_products", JSON.stringify(updatedProducts));
    };

    const removeProduct = (id: number) => {
        const updatedProducts = products.filter(p => p.id !== id);
        setProducts(updatedProducts);
        localStorage.setItem("mhs_products", JSON.stringify(updatedProducts));
    };

    const handleProfileUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        const userData = JSON.parse(localStorage.getItem("mhs_user") || "{}");
        localStorage.setItem("mhs_user", JSON.stringify({ ...userData, name: adminName, pic: adminPic }));
        setIsEditing(false);
        alert("Profile Updated Successfully!");
    };

    return (
        <div className="min-h-screen bg-background pt-24 pb-12 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-2xl overflow-hidden bg-primary/20 border border-primary/50 relative group cursor-pointer" onClick={() => setIsEditing(true)}>
                            {adminPic ? <img src={adminPic} alt="Admin Profile" className="w-full h-full object-cover" /> : <Users className="w-full h-full p-4 text-primary" />}
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                <Plus size={20} className="text-white" />
                            </div>
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold text-white tracking-tighter uppercase">Admin <span className="text-primary">{adminName}</span></h1>
                            <p className="text-gray-400">Manage your store, products, and analytics.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={() => setIsEditing(!isEditing)}
                            className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-white hover:border-primary transition-all font-bold"
                        >
                            {isEditing ? "Close Profile" : "Edit Profile"}
                        </button>
                        <div className="text-sm font-medium bg-primary/10 text-primary px-4 py-2 rounded-full border border-primary/20 flex items-center">
                            System Status: <span className="text-green-400 ml-2">Active</span>
                        </div>
                    </div>
                </header>

                {isEditing && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mb-12 p-8 rounded-[2.5rem] bg-white/5 border border-primary/30 backdrop-blur-xl"
                    >
                        <h2 className="text-2xl font-bold text-white mb-6">Edit Admin Profile</h2>
                        <form className="grid grid-cols-1 md:grid-cols-3 gap-6" onSubmit={handleProfileUpdate}>
                            <div className="space-y-2">
                                <label className="text-xs text-gray-500 uppercase font-bold ml-1">Admin Username</label>
                                <input
                                    type="text"
                                    value={adminName}
                                    onChange={(e) => setAdminName(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-primary transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs text-gray-500 uppercase font-bold ml-1">Master Password</label>
                                <input
                                    type="password"
                                    value={adminPass}
                                    onChange={(e) => setAdminPass(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-primary transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs text-gray-500 uppercase font-bold ml-1">Upload Profile Pic</label>
                                <div className="relative group/file">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => handleFileUpload(e, 'profile')}
                                        className="absolute inset-0 opacity-0 cursor-pointer z-10"
                                    />
                                    <div className="w-full bg-white/5 border border-dashed border-white/20 rounded-2xl px-6 py-4 text-gray-400 group-hover/file:border-primary transition-all flex items-center justify-between">
                                        <span>{adminPic ? "Pic Selected" : "Choose Image"}</span>
                                        <Plus size={18} />
                                    </div>
                                </div>
                            </div>
                            <button className="md:col-span-3 bg-primary text-black font-black py-4 rounded-2xl hover:bg-yellow-400 transition-all uppercase tracking-widest mt-4">
                                Save Changes
                            </button>
                        </form>
                    </motion.div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {[
                        { label: "Total Revenue", value: "$12,450", icon: TrendingUp, color: "text-green-400" },
                        { label: "Active Orders", value: "24", icon: Package, color: "text-blue-400" },
                        { label: "Total Customers", value: "1,120", icon: Users, color: "text-purple-400" },
                        { label: "System Load", value: "12%", icon: Settings, color: "text-gray-400" },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-6 rounded-3xl bg-white/5 border border-white/10"
                        >
                            <stat.icon size={24} className={`${stat.color} mb-4`} />
                            <p className="text-gray-400 text-sm">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
                        </motion.div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-1 p-8 rounded-3xl bg-white/5 border border-white/10 h-fit"
                    >
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                            <Plus size={20} className="text-primary" /> Add New Product
                        </h2>
                        <form className="space-y-4" onSubmit={addProduct}>
                            <input
                                type="text"
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                                placeholder="Product Name"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-primary transition-all"
                            />
                            <input
                                type="number"
                                value={newPrice}
                                onChange={(e) => setNewPrice(e.target.value)}
                                placeholder="Price ($)"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-primary transition-all"
                            />
                            <div className="relative group/file">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleFileUpload(e, 'product')}
                                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                                />
                                <div className="w-full bg-white/5 border border-dashed border-white/20 rounded-2xl px-6 py-4 text-gray-400 group-hover/file:border-primary transition-all flex items-center justify-between">
                                    <span>{newImage ? "Image Ready" : "Upload Image"}</span>
                                    <Plus size={18} />
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-2xl cursor-pointer hover:border-primary transition-all">
                                <input
                                    type="checkbox"
                                    id="featured"
                                    checked={newFeatured}
                                    onChange={(e) => setNewFeatured(e.target.checked)}
                                    className="w-5 h-5 accent-primary rounded cursor-pointer"
                                />
                                <label htmlFor="featured" className="text-sm text-gray-400 cursor-pointer font-bold">FEATURING ON HOME</label>
                            </div>
                            <button className="w-full bg-primary text-black font-black py-4 rounded-2xl hover:bg-yellow-400 transition-all mt-4">
                                Publish Product
                            </button>
                        </form>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-2 p-8 rounded-3xl bg-white/5 border border-white/10"
                    >
                        <h2 className="text-2xl font-bold text-white mb-6">Inventory</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-white/5 text-gray-500 text-xs uppercase tracking-widest font-bold">
                                        <th className="pb-4">Product</th>
                                        <th className="pb-4">Price</th>
                                        <th className="pb-4 text-center">Home</th>
                                        <th className="pb-4">Stock</th>
                                        <th className="pb-4 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {products.map((p) => (
                                        <tr key={p.id} className="group hover:bg-white/[0.02]">
                                            <td className="py-4 text-white font-medium">{p.name}</td>
                                            <td className="py-4 text-gray-400">${p.price}</td>
                                            <td className="py-4 text-center">
                                                <button onClick={() => toggleFeatured(p.id)} className={`${p.featured ? 'text-primary' : 'text-gray-600'} hover:scale-110 transition-transform`}>
                                                    <Star size={18} fill={p.featured ? "currentColor" : "none"} />
                                                </button>
                                            </td>
                                            <td className="py-4 text-gray-400">{p.stock}</td>
                                            <td className="py-4 text-right">
                                                <button onClick={() => removeProduct(p.id)} className="text-gray-500 hover:text-red-400">
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
