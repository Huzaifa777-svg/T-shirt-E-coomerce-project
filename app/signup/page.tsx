"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { User, Lock, Mail, ArrowRight } from "lucide-react";

export default function Signup() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute bottom-1/4 right-1/4 w-[60%] h-[60%] bg-primary/5 rounded-full blur-[120px]"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md p-8 md:p-12 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl"
            >
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-white mb-2 tracking-tighter uppercase">Join the <span className="text-primary">Elite</span></h1>
                    <p className="text-gray-400">Create your VIP account to start shopping.</p>
                </div>

                <form className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400 ml-1">Full Name</label>
                        <div className="relative">
                            <User size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                required
                                placeholder="John Doe"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 outline-none focus:border-primary transition-all text-white"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-400 ml-1">Email Address</label>
                        <div className="relative">
                            <Mail size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="email"
                                required
                                placeholder="john@example.com"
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
                                placeholder="••••••••"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 outline-none focus:border-primary transition-all text-white"
                            />
                        </div>
                    </div>

                    <div className="flex items-start gap-2 px-1">
                        <input type="checkbox" required className="mt-1 w-4 h-4 rounded border-white/10 bg-white/5 text-primary accent-primary" />
                        <span className="text-xs text-gray-400">I agree to the <Link href="#" className="text-primary hover:underline">Terms of Service</Link> and <Link href="#" className="text-primary hover:underline">Privacy Policy</Link></span>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-primary text-black font-black py-4 rounded-2xl hover:bg-yellow-400 transition-all flex items-center justify-center gap-2 mt-4"
                    >
                        Create Account <ArrowRight size={18} />
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-gray-400">
                    Already have an account? <Link href="/login" className="text-primary hover:underline font-bold">Log in</Link>
                </div>
            </motion.div>
        </div>
    );
}
