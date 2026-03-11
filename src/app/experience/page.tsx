"use client";
import React from "react";
import { motion } from "framer-motion";
import BackgroundScene from "@/components/BackgroundScene";
import { GraduationCap, ShieldCheck, Droplets } from "lucide-react";

export default function Experience() {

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
                        className={char === " " ? "w-2 md:w-4" : ""}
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

            <div className="relative z-10 w-full min-h-screen flex flex-col items-center pt-32 pb-24 px-4 md:px-8 max-w-6xl mx-auto pointer-events-auto">
                <HandwritingTitle
                    text="The Scholar's Path"
                    delayOffset={0.5}
                    className="text-5xl md:text-7xl lg:text-8xl mb-24 text-center z-20"
                />

                {/* The Timeline Container */}
                <div className="relative flex flex-col w-full max-w-5xl items-center gap-16 md:gap-0">

                    {/* Winding SVG Timeline Path (Desktop Only) */}
                    <svg
                        className="hidden md:block absolute top-0 left-0 w-full h-[800px] pointer-events-none z-0"
                        preserveAspectRatio="none"
                        viewBox="0 0 1000 800"
                    >
                        <motion.path
                            d="M 100 800 C 200 600, 300 500, 500 500 C 700 500, 800 400, 900 100"
                            fill="transparent"
                            stroke="rgba(16, 185, 129, 0.3)" // soft emerald
                            strokeWidth="8"
                            strokeDasharray="16 16"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 2.5, ease: "easeInOut" }}
                        />
                    </svg>

                    {/* Milestone 1: Technical Mentor (KALVIUM) */}
                    {/* Position: Bottom / Leftish on desktop path */}
                    <motion.div
                        className="relative z-10 w-full md:w-[45%] md:self-start md:ml-[10%] bg-white/40 backdrop-blur-md shadow-lg border border-white/60 p-6 md:p-8 flex flex-col gap-4"
                        style={{ borderRadius: "2rem 4rem 2rem 1rem" }} // Knowledge Cloud
                        initial={{ opacity: 0, scale: 0.8, y: 50 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                    >
                        {/* Perched Bird Simulation using an icon or absolute div */}
                        <div className="absolute -top-6 -right-4 w-8 h-8 opacity-60">
                            {/* Simple CSS bird placeholder or generic SVG that fits theme */}
                            <svg viewBox="0 0 24 24" fill="none" stroke="#064e3b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 7h.01" /><path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20" /><path d="m20 7 2 .5-2 .5" /><path d="M10 18v3" /><path d="M14 17.75V21" /><path d="M7 18a6 6 0 0 0 3.84-10.61" /></svg>
                        </div>

                        <div className="flex items-center gap-4 mb-2">
                            <div className="flex items-center justify-center p-3 rounded-full bg-emerald-100/80 text-emerald-700 shadow-sm border border-emerald-200/50">
                                <GraduationCap size={28} />
                            </div>
                            <h3 className="font-cursive text-2xl md:text-3xl text-emerald-800 tracking-wide">
                                Technical Mentor
                            </h3>
                        </div>
                        <div className="font-sans text-gray-800 text-base md:text-lg">
                            <p className="font-medium text-emerald-700 mb-1">@ KALVIUM | July 2025 – Present</p>
                            <p className="mt-2 text-gray-700 leading-relaxed">
                                Mentoring B.Tech CSE students, guiding them through complex software development paradigms, and fostering a culture of clean code and robust architecture.
                            </p>
                        </div>
                    </motion.div>

                    {/* Milestone 2: M.Tech Researcher (PhishCatcher) */}
                    {/* Position: Middle / Center on desktop path */}
                    <motion.div
                        className="relative z-10 w-full md:w-[45%] md:self-center md:mt-24 bg-white/40 backdrop-blur-md shadow-lg border border-white/60 p-6 md:p-8 flex flex-col gap-4"
                        style={{ borderRadius: "4rem 2rem 4rem 2rem" }} // Security shield / leaf shape
                        initial={{ opacity: 0, scale: 0.8, y: 50 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: 0.2, type: "spring", bounce: 0.4 }}
                    >
                        <div className="flex items-center gap-4 mb-2">
                            <div className="flex items-center justify-center p-3 rounded-full bg-stone-100/80 text-stone-700 shadow-sm border border-stone-200/50">
                                <ShieldCheck size={28} />
                            </div>
                            <h3 className="font-cursive text-2xl md:text-3xl text-stone-800 tracking-wide">
                                Researcher & Developer
                            </h3>
                        </div>
                        <div className="font-sans text-gray-800 text-base md:text-lg">
                            <p className="font-medium text-stone-600 mb-1">M.Tech Research | PhishCatcher</p>
                            <p className="mt-2 text-gray-700 leading-relaxed">
                                Developed "PhishCatcher" using advanced Machine Learning techniques. Conducted deep research analyzing cyber threats, resulting in a successfully published paper in SCOPUS.
                            </p>
                        </div>
                    </motion.div>

                    {/* Milestone 3: Product Developer Intern (AICTE Lab) */}
                    {/* Position: Top / Rightish on desktop path */}
                    <motion.div
                        className="relative z-10 w-full md:w-[45%] md:self-end md:mr-[10%] md:mt-24 bg-white/40 backdrop-blur-md shadow-lg border border-white/60 p-6 md:p-8 flex flex-col gap-4"
                        style={{ borderRadius: "4rem 4rem 1rem 4rem" }} // Droplet / Cloud shape
                        initial={{ opacity: 0, scale: 0.8, y: 50 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: 0.4, type: "spring", bounce: 0.4 }}
                    >
                        <div className="flex items-center gap-4 mb-2">
                            <motion.div
                                className="flex items-center justify-center p-3 rounded-full shadow-sm border border-white/50"
                                animate={{
                                    backgroundColor: ["rgba(219,234,254,0.8)", "rgba(254,226,226,0.8)", "rgba(219,234,254,0.8)"], // blue-100 to red-100
                                    color: ["#2563eb", "#dc2626", "#2563eb"], // text-blue-600 to text-red-600
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            >
                                <Droplets size={28} />
                            </motion.div>
                            <h3 className="font-cursive text-2xl md:text-3xl text-cyan-800 tracking-wide">
                                Product Dev Intern
                            </h3>
                        </div>
                        <div className="font-sans text-gray-800 text-base md:text-lg">
                            <p className="font-medium text-cyan-700 mb-1">@ AICTE Lab | Nov 2022 – May 2023</p>
                            <p className="mt-2 text-gray-700 leading-relaxed">
                                Developed a Smart Water Bottle equipped with real-time temperature sensing logic that actively adapts to external environmental parameters, blending IoT with intuitive design.
                            </p>
                        </div>
                    </motion.div>

                </div>
            </div>
        </main>
    );
}
