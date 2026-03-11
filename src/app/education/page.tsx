"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BackgroundScene from "@/components/BackgroundScene";
import { BookOpen, School, FileText, CloudRain, Trophy, ChevronRight, ChevronLeft } from "lucide-react";

export default function Education() {
    const [currentPage, setCurrentPage] = useState(0);

    // Diary pages data
    const diaryPages = [
        {
            chapter: "Chapter 1: The Foundation",
            degree: "Bachelor of Technology in ECE",
            school: "Vignan's Institute",
            years: "2019 — 2023",
            location: "Visakhapatnam, Andhra Pradesh",
            icon: <School size={32} className="text-[#8B5A2B]" />
        },
        {
            chapter: "Chapter 2: The Specialization",
            degree: "Master of Technology in CSE",
            school: "KL University",
            years: "2023 — 2025",
            location: "Guntur, Andhra Pradesh",
            icon: <BookOpen size={32} className="text-[#8B5A2B]" />
        }
    ];

    const turnNext = () => {
        if (currentPage < diaryPages.length - 1) setCurrentPage(p => p + 1);
    };

    const turnPrev = () => {
        if (currentPage > 0) setCurrentPage(p => p - 1);
    };

    // Abstracted title animation for handwriting effect
    const HandwritingTitle = ({ text, delayOffset = 0, className = "" }: { text: string; delayOffset?: number; className?: string }) => {
        return (
            <div className={`font-cursive font-bold text-[#166534] drop-shadow-sm flex flex-wrap ${className}`}>
                {text.split("").map((char, i) => (
                    <motion.span
                        key={`${text}-${i}`}
                        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{
                            duration: 0.3,
                            delay: delayOffset + i * 0.04,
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

    return (
        <main className="relative min-h-screen w-full selection:bg-emerald-200 overflow-x-hidden">
            {/* The base nature scene */}
            <BackgroundScene />

            <div className="relative z-10 w-full min-h-screen flex flex-col items-center pt-32 pb-40 px-4 md:px-8 max-w-6xl mx-auto pointer-events-auto">

                {/* 1. The Scholar's Diary (Education Section) */}
                <div className="w-full mb-32 flex flex-col items-center relative">
                    <HandwritingTitle
                        text="The Scholar's Diary"
                        delayOffset={0.1}
                        className="text-5xl md:text-7xl lg:text-8xl mb-16 z-20 justify-center text-center"
                    />

                    {/* The Open Book Container */}
                    <motion.div
                        initial={{ opacity: 0, y: 50, rotateX: 20 }}
                        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                        className="relative w-full max-w-4xl min-h-[400px] flex flex-col md:flex-row bg-orange-50/95 backdrop-blur-md shadow-2xl rounded-2xl md:rounded-[2rem] border border-orange-200/50 perspective-1000"
                        style={{
                            // Ruled paper lines aesthetic
                            backgroundImage: "linear-gradient(transparent 95%, rgba(139, 90, 43, 0.1) 95%)",
                            backgroundSize: "100% 2.5rem"
                        }}
                    >
                        {/* Book Spine (Desktop only) */}
                        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-8 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#8B5A2B]/10 to-transparent shadow-[inset_0_0_20px_rgba(139,90,43,0.15)] z-20 pointer-events-none"></div>

                        {/* Interactive Page Spread */}
                        <div className="w-full relative flex overflow-hidden rounded-2xl md:rounded-[2rem] p-8 md:p-12 min-h-[400px]">

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentPage}
                                    initial={{ opacity: 0, x: 50, rotateY: 15 }}
                                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                                    exit={{ opacity: 0, x: -50, rotateY: -15 }}
                                    transition={{ duration: 0.5, ease: "easeInOut" }}
                                    className="w-full flex flex-col items-center justify-center text-center relative z-10"
                                >
                                    {/* Page Content */}
                                    <div className="mb-6 opacity-60">
                                        {diaryPages[currentPage].icon}
                                    </div>
                                    <h3 className="font-sans text-sm md:text-base font-bold text-[#8B5A2B] uppercase tracking-widest mb-4">
                                        {diaryPages[currentPage].chapter}
                                    </h3>
                                    <HandwritingTitle
                                        text={diaryPages[currentPage].school}
                                        className="text-4xl md:text-5xl justify-center mb-6"
                                        delayOffset={0.2}
                                    />
                                    <h2 className="font-sans font-bold text-xl md:text-2xl text-stone-800 mb-4">
                                        {diaryPages[currentPage].degree}
                                    </h2>
                                    <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 font-sans text-stone-600 font-medium">
                                        <span className="text-emerald-800 bg-emerald-100/50 px-3 py-1 rounded-full text-sm">
                                            {diaryPages[currentPage].years}
                                        </span>
                                        <span className="hidden md:inline text-stone-300">•</span>
                                        <span className="text-sm border-b border-stone-300/50 pb-0.5">
                                            {diaryPages[currentPage].location}
                                        </span>
                                    </div>
                                </motion.div>
                            </AnimatePresence>

                            {/* Page Navigation UI */}
                            {/* Prev Page Tab */}
                            <button
                                onClick={turnPrev}
                                disabled={currentPage === 0}
                                className={`absolute left-0 top-1/2 -translate-y-1/2 p-2 md:p-4 text-[#8B5A2B] hover:text-emerald-800 hover:bg-orange-100/50 rounded-r-2xl transition-all z-30 ${currentPage === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
                                aria-label="Previous Page"
                            >
                                <ChevronLeft size={32} />
                            </button>

                            {/* Next Page Tab */}
                            <button
                                onClick={turnNext}
                                disabled={currentPage === diaryPages.length - 1}
                                className={`absolute right-0 top-1/2 -translate-y-1/2 p-2 md:p-4 text-[#8B5A2B] hover:text-emerald-800 hover:bg-orange-100/50 rounded-l-2xl transition-all z-30 ${currentPage === diaryPages.length - 1 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
                                aria-label="Next Page"
                            >
                                <ChevronRight size={32} />
                            </button>

                            {/* Page Number Indicator */}
                            <div className="absolute bottom-4 left-0 right-0 flex justify-center z-10 font-sans text-xs text-stone-400 font-medium tracking-widest">
                                PAGE {currentPage + 1} OF {diaryPages.length}
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* 2. The Tree of Knowledge (Achievements Redesign) */}
                <div className="w-full flex flex-col items-center mt-16 md:mt-24">
                    <HandwritingTitle
                        text="The Harvest"
                        delayOffset={0.2}
                        className="text-5xl md:text-7xl lg:text-8xl mb-8 z-20 text-center justify-center"
                    />
                    <p className="font-sans text-emerald-800/80 text-lg max-w-2xl text-center mb-16 md:mb-32 z-20">
                        Seeds planted through hard work bearing the fruits of certification and publication.
                    </p>

                    {/* Desktop Tree Container */}
                    <div className="hidden md:block relative w-full max-w-[1000px] aspect-[5/4] z-10 mx-auto">
                        {/* The SVG Tree Background */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 800" preserveAspectRatio="none">
                            {/* Leaf Canopies (Background clusters) */}
                            <ellipse cx="250" cy="300" rx="180" ry="120" fill="rgba(16, 185, 129, 0.1)" filter="blur(20px)" />
                            <ellipse cx="750" cy="200" rx="200" ry="150" fill="rgba(16, 185, 129, 0.15)" filter="blur(20px)" />
                            <ellipse cx="600" cy="500" rx="160" ry="100" fill="rgba(16, 185, 129, 0.1)" filter="blur(20px)" />

                            {/* Tree Trunk & Branches */}
                            {/* Trunk */}
                            <path d="M 500 800 Q 480 600, 500 400" fill="none" stroke="#4B3621" strokeWidth="30" strokeLinecap="round" />
                            <path d="M 500 800 Q 520 600, 500 400" fill="none" stroke="#3D2B1F" strokeWidth="20" strokeLinecap="round" />

                            {/* Branch 1 (Left - SCOPUS) */}
                            <path d="M 495 450 Q 350 400, 250 350" fill="none" stroke="#4B3621" strokeWidth="18" strokeLinecap="round" />

                            {/* Branch 2 (Top Right - Cloud) */}
                            <path d="M 500 420 Q 600 300, 750 250" fill="none" stroke="#4B3621" strokeWidth="16" strokeLinecap="round" />

                            {/* Branch 3 (Bottom Right - Hackathon) */}
                            <path d="M 495 550 Q 550 500, 600 470" fill="none" stroke="#4B3621" strokeWidth="14" strokeLinecap="round" />
                        </svg>

                        {/* Hanging Fruit 1: SCOPUS Apple (Left Branch) */}
                        <motion.div
                            className="absolute z-20 flex flex-col items-center"
                            style={{ left: "25%", top: "43.75%", transformOrigin: "top center", transform: "translateX(-50%)" }} // x: 250, y: 350
                            animate={{ rotate: [-3, 3, -3] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        >
                            {/* The Stem */}
                            <div className="w-1.5 h-6 bg-[#4B3621] rounded-full"></div>
                            {/* The Fruit Body */}
                            <div className="bg-gradient-to-br from-rose-50 to-rose-100 shadow-xl border border-rose-200 p-6 flex flex-col items-center text-center w-64 -mt-2 relative group" style={{ borderRadius: "3rem 3rem 4rem 4rem" }}>
                                <motion.div whileHover={{ scale: 1.1 }} className="p-3 bg-white/60 rounded-full text-rose-600 mb-3 shadow-sm absolute -top-8 border border-rose-100">
                                    <FileText size={24} />
                                </motion.div>
                                <h4 className="font-cursive text-xl text-rose-900 mb-2 mt-4">SCOPUS Publication</h4>
                                <p className="font-sans text-xs text-stone-700">
                                    Authored and published a deep-learning research paper on "PhishCatcher".
                                </p>
                            </div>
                        </motion.div>

                        {/* Hanging Fruit 2: Cloud Blueberry (Top Right Branch) */}
                        <motion.div
                            className="absolute z-20 flex flex-col items-center"
                            style={{ left: "75%", top: "31.25%", transformOrigin: "top center", transform: "translateX(-50%)" }} // x: 750, y: 250
                            animate={{ rotate: [-4, 4, -4] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                        >
                            {/* The Stem */}
                            <div className="w-1.5 h-8 bg-[#4B3621] rounded-full text-center"></div>
                            {/* The Fruit Body */}
                            <div className="bg-gradient-to-br from-sky-50 to-sky-100 shadow-xl border border-sky-200 p-6 flex flex-col items-center text-center w-64 -mt-2 relative group" style={{ borderRadius: "3rem 3rem 4rem 4rem" }}>
                                <motion.div whileHover={{ scale: 1.1 }} className="p-3 bg-white/60 rounded-full text-sky-600 mb-3 shadow-sm absolute -top-8 border border-sky-100">
                                    <CloudRain size={24} />
                                </motion.div>
                                <h4 className="font-cursive text-xl text-sky-900 mb-2 mt-4">Certified Cloud Assoc.</h4>
                                <p className="font-sans text-xs text-stone-700">
                                    Demonstrated architectural proficiency and security best practices.
                                </p>
                            </div>
                        </motion.div>

                        {/* Hanging Fruit 3: Hackathon Mango (Bottom Right Branch) */}
                        <motion.div
                            className="absolute z-20 flex flex-col items-center"
                            style={{ left: "60%", top: "58.75%", transformOrigin: "top center", transform: "translateX(-50%)" }} // x: 600, y: 470
                            animate={{ rotate: [-2.5, 2.5, -2.5] }}
                            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
                        >
                            {/* The Stem */}
                            <div className="w-1.5 h-5 bg-[#4B3621] rounded-full"></div>
                            {/* The Fruit Body */}
                            <div className="bg-gradient-to-br from-orange-50 to-orange-100 shadow-xl border border-orange-200 p-6 flex flex-col items-center text-center w-64 -mt-1 relative group" style={{ borderRadius: "3rem 3rem 4rem 4rem" }}>
                                <motion.div whileHover={{ scale: 1.1 }} className="p-3 bg-white/60 rounded-full text-orange-600 mb-3 shadow-sm absolute -top-8 border border-orange-100">
                                    <Trophy size={24} />
                                </motion.div>
                                <h4 className="font-cursive text-xl text-orange-900 mb-2 mt-4">Hackathon Winner</h4>
                                <p className="font-sans text-xs text-stone-700">
                                    Secured 1st Prize developing the "Smart Water Bottle" IoT ecosystem.
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Mobile Fallback: Stacked Fruits with Central Vine */}
                    <div className="md:hidden flex flex-col items-center w-full gap-16 relative py-8">
                        {/* Central Vine for Mobile */}
                        <div className="absolute top-0 bottom-0 left-1/2 w-1.5 -translate-x-1/2 bg-[#4B3621] rounded-full z-0"></div>

                        {/* Mobile Fruit 1 */}
                        <motion.div initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="z-10 bg-gradient-to-br from-rose-50 to-rose-100 shadow-xl border border-rose-200 p-6 flex flex-col items-center text-center w-[85%] relative" style={{ borderRadius: "2rem" }}>
                            <div className="p-3 bg-white/60 rounded-full text-rose-600 mb-3 shadow-sm border border-rose-100">
                                <FileText size={24} />
                            </div>
                            <h4 className="font-cursive text-2xl text-rose-900 mb-2 mt-2">SCOPUS Publication</h4>
                            <p className="font-sans text-sm text-stone-700">Authored and published a deep-learning research paper on "PhishCatcher".</p>
                        </motion.div>

                        {/* Mobile Fruit 2 */}
                        <motion.div initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="z-10 bg-gradient-to-br from-sky-50 to-sky-100 shadow-xl border border-sky-200 p-6 flex flex-col items-center text-center w-[85%] relative" style={{ borderRadius: "2rem" }}>
                            <div className="p-3 bg-white/60 rounded-full text-sky-600 mb-3 shadow-sm border border-sky-100">
                                <CloudRain size={24} />
                            </div>
                            <h4 className="font-cursive text-2xl text-sky-900 mb-2 mt-2">Certified Cloud Assoc.</h4>
                            <p className="font-sans text-sm text-stone-700">Demonstrated architectural proficiency and security best practices.</p>
                        </motion.div>

                        {/* Mobile Fruit 3 */}
                        <motion.div initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} className="z-10 bg-gradient-to-br from-orange-50 to-orange-100 shadow-xl border border-orange-200 p-6 flex flex-col items-center text-center w-[85%] relative" style={{ borderRadius: "2rem" }}>
                            <div className="p-3 bg-white/60 rounded-full text-orange-600 mb-3 shadow-sm border border-orange-100">
                                <Trophy size={24} />
                            </div>
                            <h4 className="font-cursive text-2xl text-orange-900 mb-2 mt-2">Hackathon Winner</h4>
                            <p className="font-sans text-sm text-stone-700">Secured 1st Prize developing the "Smart Water Bottle" IoT ecosystem.</p>
                        </motion.div>
                    </div>
                </div>

            </div>
        </main>
    );
}
