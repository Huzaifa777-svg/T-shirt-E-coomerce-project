"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { AlignJustify, X, ShoppingCart, User, LogOut, LayoutDashboard, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [user, setUser] = useState<{ role: string, email: string, name?: string, pic?: string } | null>(null);
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const { cartCount } = useCart();
    const router = useRouter();

    useEffect(() => {
        // Mock check for logged in user
        const storedUser = localStorage.getItem("mhs_user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const logout = () => {
        localStorage.removeItem("mhs_user");
        setUser(null);
        setShowProfileMenu(false);
        router.push("/login");
    };

    return (
        <nav className="fixed w-full z-50 top-0 start-0 border-b border-white/10 bg-background/50 backdrop-blur-md">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                    <span className="self-center text-2xl font-bold whitespace-nowrap text-primary tracking-tighter">
                        MHS<span className="text-white">STORE</span>
                    </span>
                </Link>

                <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse items-center gap-4">
                    {/* Cart Icon */}
                    <Link href="/cart" className="relative text-white hover:text-primary transition-colors">
                        <ShoppingCart size={24} />
                        <AnimatePresence>
                            {cartCount > 0 && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    exit={{ scale: 0 }}
                                    className="absolute -top-2 -right-2 bg-primary text-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full"
                                >
                                    {cartCount}
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </Link>

                    {/* User Actions / Profile Dropdown */}
                    {user ? (
                        <div className="relative">
                            <button
                                onClick={() => setShowProfileMenu(!showProfileMenu)}
                                className="flex items-center gap-2 p-1 rounded-full border border-white/10 bg-white/5 hover:border-primary/40 transition-all"
                            >
                                <div className="w-8 h-8 rounded-full overflow-hidden bg-primary/20 flex items-center justify-center border border-primary/20">
                                    {user.pic ? (
                                        <img src={user.pic} alt="User Profile" className="w-full h-full object-cover" />
                                    ) : (
                                        <User size={18} className="text-primary" />
                                    )}
                                </div>
                                <ChevronDown size={14} className={`text-gray-400 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} />
                            </button>

                            <AnimatePresence>
                                {showProfileMenu && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute right-0 mt-3 w-48 rounded-2xl bg-card border border-white/10 shadow-2xl overflow-hidden z-[60]"
                                    >
                                        <div className="px-4 py-3 border-b border-white/5 bg-white/[0.02]">
                                            <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">{user.name || 'Account'}</p>
                                            <p className="text-sm font-medium text-white truncate">{user.email}</p>
                                        </div>
                                        <div className="p-2">
                                            <Link
                                                href={`/dashboard/${user.role === 'admin' ? 'admin' : 'customer'}`}
                                                onClick={() => setShowProfileMenu(false)}
                                                className="flex items-center gap-3 w-full px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-all font-bold"
                                            >
                                                <LayoutDashboard size={18} className="text-primary" /> Dashboard
                                            </Link>
                                            <button
                                                onClick={logout}
                                                className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all font-bold mt-1"
                                            >
                                                <LogOut size={18} /> Logout
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <Link href="/login" className="text-sm font-black text-black bg-primary px-6 py-2.5 rounded-full hover:bg-yellow-400 transition-all active:scale-95">
                            LOGIN
                        </Link>
                    )}

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        type="button"
                        className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
                        aria-controls="navbar-sticky"
                        aria-expanded={isOpen}
                    >
                        <span className="sr-only">Open main menu</span>
                        {isOpen ? <X /> : <AlignJustify />}
                    </button>
                </div>

                <div
                    className={`items-center justify-between w-full md:flex md:w-auto md:order-1 ${isOpen ? "block" : "hidden"
                        }`}
                    id="navbar-sticky"
                >
                    <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-transparent dark:bg-gray-800 md:dark:bg-transparent dark:border-gray-700">
                        {["Home", "About", "Shop", "Contact"].map((item) => (
                            <li key={item}>
                                <Link
                                    href={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "")}`}
                                    className="block py-2 px-3 text-white rounded md:bg-transparent md:hover:text-primary md:p-0 transition-colors uppercase tracking-widest text-sm"
                                    aria-current="page"
                                >
                                    {item}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    );
}
