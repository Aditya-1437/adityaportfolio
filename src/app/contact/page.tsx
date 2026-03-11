"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BackgroundScene from "@/components/BackgroundScene";
import { Send, Feather, Github, Linkedin, Twitter } from "lucide-react";

// Abstracted title animation for handwriting effect
const HandwritingTitle = ({ text, delayOffset = 0, className = "" }: { text: string; delayOffset?: number; className?: string }) => {
    return (
        <div className={`font-cursive font-bold text-[#166534] drop-shadow-sm flex flex-wrap justify-center ${className}`}>
            {text.split("").map((char, i) => (
                <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{
                        duration: 0.4,
                        delay: delayOffset + i * 0.05,
                        ease: "easeOut",
                    }}
                    className={char === " " ? "w-2 md:w-3" : ""}
                >
                    {char}
                </motion.span>
            ))}
        </div>
    );
};

export default function Contact() {
    const [isFocused, setIsFocused] = useState<string | null>(null);
    const [isSending, setIsSending] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Simulate sending the email
    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSending(true);

        // Wait for the bird animation to fly off screen (1.5s), then show success state
        setTimeout(() => {
            setIsSending(false);
            setIsSuccess(true);
        }, 1500);
    };

    return (
        <main className="relative min-h-screen w-full selection:bg-emerald-200 overflow-x-hidden">
            {/* Base nature scene (High Density) */}
            <BackgroundScene density="high" />

            <div className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center pt-24 pb-32 px-4 md:px-8 max-w-4xl mx-auto pointer-events-auto">
                <HandwritingTitle
                    text="Message in a Bottle"
                    delayOffset={0.2}
                    className="text-5xl md:text-7xl lg:text-8xl mb-12 z-20 text-center"
                />

                {/* 1. The Writing Desk in the Wild (Parchment Paper) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8, type: "spring", bounce: 0.3, delay: 0.4 }}
                    className="w-full max-w-2xl relative"
                >
                    {/* The Parchment Container */}
                    <div
                        className="bg-orange-50/90 backdrop-blur-md shadow-2xl p-8 md:p-14 relative"
                        // Custom clip path to simulate aged, irregularly ripped parchment edges
                        style={{
                            clipPath: "polygon(0% 2%, 10% 0%, 20% 1%, 30% 0%, 40% 1%, 50% 0%, 60% 1%, 70% 0%, 80% 2%, 90% 0%, 100% 1%, 99% 10%, 100% 20%, 98% 30%, 100% 40%, 99% 50%, 100% 60%, 98% 70%, 100% 80%, 99% 90%, 100% 98%, 90% 100%, 80% 99%, 70% 100%, 60% 99%, 50% 100%, 40% 98%, 30% 100%, 20% 99%, 10% 100%, 0% 98%, 1% 90%, 0% 80%, 2% 70%, 0% 60%, 1% 50%, 0% 40%, 1% 30%, 0% 20%, 2% 10%)"
                        }}
                    >
                        {/* Soft inner shadow/texture line to sell the "paper" feel */}
                        <div className="absolute inset-2 border border-orange-900/10 pointer-events-none rounded-lg" style={{ filter: "blur(1px)" }}></div>

                        <AnimatePresence mode="wait">
                            {!isSuccess ? (
                                <motion.form
                                    key="form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.4 }}
                                    className="flex flex-col gap-8 relative z-10"
                                    onSubmit={handleSend}
                                >
                                    {/* Name Input */}
                                    <div className="relative flex flex-col gap-1 w-full">
                                        <label htmlFor="name" className="font-cursive text-3xl text-[#8B5A2B] tracking-wide ml-1">Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            required
                                            onFocus={() => setIsFocused("name")}
                                            onBlur={() => setIsFocused(null)}
                                            className="bg-transparent border-none outline-none font-sans text-stone-800 text-lg py-2 px-1 placeholder-stone-400/50 transition-colors"
                                            placeholder="Your full name"
                                        />
                                        {/* Static Underline */}
                                        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#8B5A2B]/20"></div>
                                        {/* "Growing Vine" Focused Underline */}
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: isFocused === "name" ? "100%" : "0%" }}
                                            transition={{ duration: 0.4, ease: "easeOut" }}
                                            className="absolute bottom-0 left-0 h-[2px] bg-[#2D5A27]"
                                        />
                                    </div>

                                    {/* Email Input */}
                                    <div className="relative flex flex-col gap-1 w-full">
                                        <label htmlFor="email" className="font-cursive text-3xl text-[#8B5A2B] tracking-wide ml-1">Email</label>
                                        <input
                                            type="email"
                                            id="email"
                                            required
                                            onFocus={() => setIsFocused("email")}
                                            onBlur={() => setIsFocused(null)}
                                            className="bg-transparent border-none outline-none font-sans text-stone-800 text-lg py-2 px-1 placeholder-stone-400/50 transition-colors"
                                            placeholder="you@domain.com"
                                        />
                                        {/* Static Underline */}
                                        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#8B5A2B]/20"></div>
                                        {/* "Growing Vine" Focused Underline */}
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: isFocused === "email" ? "100%" : "0%" }}
                                            transition={{ duration: 0.4, ease: "easeOut" }}
                                            className="absolute bottom-0 left-0 h-[2px] bg-[#2D5A27]"
                                        />
                                    </div>

                                    {/* Message Input */}
                                    <div className="relative flex flex-col gap-1 w-full">
                                        <label htmlFor="message" className="font-cursive text-3xl text-[#8B5A2B] tracking-wide ml-1">Message</label>
                                        <textarea
                                            id="message"
                                            rows={4}
                                            required
                                            onFocus={() => setIsFocused("message")}
                                            onBlur={() => setIsFocused(null)}
                                            className="bg-transparent border-none outline-none font-sans text-stone-800 text-lg py-2 px-1 placeholder-stone-400/50 resize-none transition-colors"
                                            placeholder="What's floating on your mind?"
                                        ></textarea>
                                        {/* Static Underline */}
                                        <div className="absolute bottom-2 left-0 w-full h-[2px] bg-[#8B5A2B]/20"></div>
                                        {/* "Growing Vine" Focused Underline */}
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: isFocused === "message" ? "100%" : "0%" }}
                                            transition={{ duration: 0.4, ease: "easeOut" }}
                                            className="absolute bottom-2 left-0 h-[2px] bg-[#2D5A27]"
                                        />
                                    </div>

                                    {/* Submit Button ("Send Bird") area */}
                                    <div className="w-full flex justify-end mt-4 relative">
                                        {/* The Flying Bird Animation Overlay (Visually escapes the button) */}
                                        <AnimatePresence>
                                            {isSending && (
                                                <motion.div
                                                    initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                                                    animate={{ x: 500, y: -400, scale: 0.5, opacity: 0 }} // Fly up and to the right
                                                    transition={{ duration: 1.2, ease: "easeIn" }}
                                                    className="absolute right-6 top-2 z-50 text-emerald-800 pointer-events-none"
                                                >
                                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="drop-shadow-sm">
                                                        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                                                    </svg>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        <button
                                            type="submit"
                                            disabled={isSending}
                                            className="group relative flex items-center gap-3 bg-[#4a5d23]/10 hover:bg-[#4a5d23]/20 border border-[#4a5d23]/30 px-8 py-3 rounded-full transition-colors overflow-hidden"
                                        >
                                            <span className={`font-sans font-bold text-[#4a5d23] tracking-widest uppercase transition-opacity duration-300 ${isSending ? 'opacity-0' : 'opacity-100'}`}>
                                                Send
                                            </span>
                                            <Send size={18} className={`text-[#4a5d23] transition-opacity duration-300 ${isSending ? 'opacity-0' : 'opacity-100'}`} />

                                            {/* Button hover border glow */}
                                            <span className="absolute inset-0 rounded-full border border-[#4a5d23]/0 group-hover:border-[#4a5d23]/50 scale-105 group-hover:scale-100 transition-all duration-500 ease-out"></span>
                                        </button>
                                    </div>
                                </motion.form>
                            ) : (
                                // Success State
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                                    className="flex flex-col items-center justify-center gap-6 py-16 w-full text-center relative z-10 min-h-[400px]"
                                >
                                    <motion.div
                                        animate={{ y: [0, -10, 0] }}
                                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                        className="text-[#8B5A2B] bg-orange-100/50 p-6 rounded-full shadow-inner"
                                    >
                                        <Feather size={48} />
                                    </motion.div>
                                    <h3 className="font-cursive text-5xl md:text-6xl text-[#166534] drop-shadow-sm">
                                        Your message has taken flight!
                                    </h3>
                                    <p className="font-sans text-stone-600 text-lg">
                                        I will catch it soon and send a reply your way.
                                    </p>

                                    <button
                                        onClick={() => setIsSuccess(false)}
                                        className="mt-8 font-sans font-bold text-sm text-[#8B5A2B] hover:text-[#4a5d23] uppercase tracking-widest border-b border-[#8B5A2B]/30 hover:border-[#4a5d23] pb-1 transition-colors"
                                    >
                                        Send another
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Social Connections Details (The "Nature's Roots") */}
                    <div className="w-full flex justify-center gap-8 mt-12 md:mt-16 relative z-20">
                        {/* LinkedIn */}
                        <motion.a
                            href="#"
                            whileHover={{ rotate: [0, -10, 10, -5, 5, 0], scale: 1.15 }}
                            transition={{ duration: 0.8 }}
                            className="bg-stone-200/80 backdrop-blur-sm p-4 rounded-full text-[#8B5A2B] border border-[#8B5A2B]/20 shadow-md hover:bg-stone-100 hover:shadow-lg hover:border-[#8B5A2B]/40 flex items-center justify-center"
                        >
                            <Linkedin size={24} strokeWidth={2.5} />
                        </motion.a>

                        {/* GitHub */}
                        <motion.a
                            href="#"
                            whileHover={{ rotate: [0, -10, 10, -5, 5, 0], scale: 1.15 }}
                            transition={{ duration: 0.8 }}
                            className="bg-[#4a5d23]/10 backdrop-blur-sm p-4 rounded-full text-[#4a5d23] border border-[#4a5d23]/20 shadow-md hover:bg-[#4a5d23]/20 hover:shadow-lg hover:border-[#4a5d23]/40 flex items-center justify-center"
                        >
                            <Github size={24} strokeWidth={2.5} />
                        </motion.a>

                        {/* Twitter */}
                        <motion.a
                            href="#"
                            whileHover={{ rotate: [0, -10, 10, -5, 5, 0], scale: 1.15 }}
                            transition={{ duration: 0.8 }}
                            className="bg-stone-200/80 backdrop-blur-sm p-4 rounded-full text-[#8B5A2B] border border-[#8B5A2B]/20 shadow-md hover:bg-stone-100 hover:shadow-lg hover:border-[#8B5A2B]/40 flex items-center justify-center"
                        >
                            <Twitter size={24} strokeWidth={2.5} />
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
