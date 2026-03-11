"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
    const nameStr = "Aditya Kuncha";

    return (
        <div className="relative z-10 flex items-center justify-center min-h-screen pointer-events-none">
            <div className="text-center px-4 w-full h-full flex flex-col items-center justify-center">
                {/* Greeting "HI" */}
                <motion.h2
                    className="font-cursive text-3xl md:text-5xl text-emerald-800/80 mb-2 -rotate-3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                >
                    Hi! I am
                </motion.h2>

                {/* "Handwriting" effect simulating typing script */}
                <h1 className="font-cursive font-bold text-7xl md:text-8xl lg:text-[10rem] text-[#166534] whitespace-nowrap drop-shadow-sm py-4 flex">
                    {nameStr.split("").map((letter, i) => (
                        <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{
                                duration: 0.4,
                                delay: 0.8 + i * 0.1, // Staggered typing speed
                                ease: "easeOut",
                            }}
                            className={letter === " " ? "w-4 md:w-8" : ""}
                        >
                            {letter}
                        </motion.span>
                    ))}
                </h1>

                {/* Subtitles */}
                <motion.div
                    className="flex flex-col md:flex-row items-center gap-2 md:gap-6 mt-6 font-medium text-emerald-900/70 text-lg md:text-2xl tracking-wide"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 3.5 }}
                >
                    <span>Technical Mentor</span>
                    <span className="hidden md:inline-block w-1.5 h-1.5 rounded-full bg-emerald-600/50"></span>
                    <span>Frontend Developer</span>
                </motion.div>
            </div>
        </div>
    );
}
