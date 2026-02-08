"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { User, Lock, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("customer");
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        const cleanEmail = email.trim().toLowerCase();
        const cleanPassword = password.trim();

        if (role === "admin") {
            // Strict Admin Validation
            if (cleanEmail === "admin" && cleanPassword === "1234") {
                const userData = { role: "admin", name: "Admin", email: "admin@mhs.com", pic: null };
                localStorage.setItem("mhs_user", JSON.stringify(userData));
                router.push("/dashboard/admin");
            } else {
                alert("Invalid Admin Credentials. Use 'admin' and '1234'.");
            }
        } else {
            // Customer Validation
            // Block using 'admin' as a customer to prevent role confusion
            if (cleanEmail === "admin") {
                alert("Role Mismatch: This is an Admin username. Please select 'Admin' role below.");
                return;
            }

            // Simple demo check for customers (any email/pass works for demo)
            const userData = {
                role: "customer",
                name: email.split('@')[0], // Use part of email as name
                email: email,
                pic: null
            };
            localStorage.setItem("mhs_user", JSON.stringify(userData));
            router.push("/dashboard/customer");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/5 rounded-full blur-[120px]"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md p-8 md:p-12 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl"
            >
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-white mb-2 tracking-tighter uppercase">Welcome <span className="text-primary">Back</span></h1>
                    <p className="text-gray-400">Enter your details to access your VIP account.</p>
                </div>

                <form className="space-y-6" onSubmit={handleLogin}>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400 ml-1">Username or Email</label>
                        <div className="relative">
                            <User size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder={role === "admin" ? "'admin'" : "your@email.com"}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 outline-none focus:border-primary transition-all text-white"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400 ml-1">Password</label>
                        <div className="relative">
                            <Lock size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 outline-none focus:border-primary transition-all text-white"
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between px-1">
                        <div className="flex items-center gap-2">
                            <input type="checkbox" className="w-4 h-4 rounded border-white/10 bg-white/5 text-primary accent-primary" />
                            <span className="text-sm text-gray-400">Remember me</span>
                        </div>
                        <Link href="#" className="text-sm text-primary hover:underline">Forgot Password?</Link>
                    </div>

                    <div className="space-y-2 pt-2">
                        <label className="text-sm font-medium text-gray-400 ml-1">Select Role (For Demo)</label>
                        <div className="flex gap-4">
                            <button
                                type="button"
                                onClick={() => setRole("customer")}
                                className={`flex-1 py-3 rounded-xl border ${role === "customer" ? "bg-primary text-black border-primary" : "bg-white/5 text-gray-400 border-white/10"} font-bold transition-all`}
                            >
                                Customer
                            </button>
                            <button
                                type="button"
                                onClick={() => setRole("admin")}
                                className={`flex-1 py-3 rounded-xl border ${role === "admin" ? "bg-primary text-black border-primary" : "bg-white/5 text-gray-400 border-white/10"} font-bold transition-all`}
                            >
                                Admin
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-primary text-black font-black py-4 rounded-2xl hover:bg-yellow-400 transition-all flex items-center justify-center gap-2 mt-4"
                    >
                        Login to Account <ArrowRight size={18} />
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-gray-400">
                    Don't have an account? <Link href="/signup" className="text-primary hover:underline font-bold">Sign up now</Link>
                </div>
            </motion.div>
        </div>
    );
}
