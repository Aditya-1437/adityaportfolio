"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function Clouds({ density = "normal" }: { density?: "normal" | "high" }) {
    return (
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            {/* Cloud 1 */}
            <motion.div
                className="absolute top-[10%] opacity-80"
                initial={{ x: "-100%" }}
                animate={{ x: "100vw" }}
                transition={{ repeat: Infinity, duration: 80, ease: "linear" }}
            >
                <svg width="150" height="80" viewBox="0 0 100 50" fill="white" className="drop-shadow-sm">
                    <path d="M 25 25 a 15 15 0 0 1 25 -10 a 20 20 0 0 1 35 10 a 10 10 0 0 1 0 20 l -55 0 a 15 15 0 0 1 -5 -20 z" />
                </svg>
            </motion.div>
            {/* Cloud 2 */}
            <motion.div
                className="absolute top-[25%] opacity-60"
                initial={{ x: "-50%" }}
                animate={{ x: "100vw" }}
                transition={{ repeat: Infinity, duration: 120, ease: "linear", delay: 10 }}
            >
                <svg width="200" height="100" viewBox="0 0 100 50" fill="white" className="drop-shadow-sm">
                    <path d="M 25 25 a 15 15 0 0 1 25 -10 a 20 20 0 0 1 35 10 a 10 10 0 0 1 0 20 l -55 0 a 15 15 0 0 1 -5 -20 z" />
                </svg>
            </motion.div>
            {/* Cloud 3 */}
            <motion.div
                className="absolute top-[5%] opacity-50"
                initial={{ x: "-120%" }}
                animate={{ x: "100vw" }}
                transition={{ repeat: Infinity, duration: 150, ease: "linear", delay: 5 }}
            >
                <svg width="120" height="60" viewBox="0 0 100 50" fill="white" className="drop-shadow-sm">
                    <path d="M 25 25 a 15 15 0 0 1 25 -10 a 20 20 0 0 1 35 10 a 10 10 0 0 1 0 20 l -55 0 a 15 15 0 0 1 -5 -20 z" />
                </svg>
            </motion.div>

            {density === "high" && (
                <>
                    {/* Cloud 4 (High Density) */}
                    <motion.div
                        className="absolute top-[18%] opacity-70 scale-75"
                        initial={{ x: "-150%" }}
                        animate={{ x: "100vw" }}
                        transition={{ repeat: Infinity, duration: 90, ease: "linear", delay: 15 }}
                    >
                        <svg width="180" height="90" viewBox="0 0 100 50" fill="white" className="drop-shadow-sm">
                            <path d="M 25 25 a 15 15 0 0 1 25 -10 a 20 20 0 0 1 35 10 a 10 10 0 0 1 0 20 l -55 0 a 15 15 0 0 1 -5 -20 z" />
                        </svg>
                    </motion.div>

                    {/* Cloud 5 (High Density) */}
                    <motion.div
                        className="absolute top-[35%] opacity-40 scale-125"
                        initial={{ x: "-80%" }}
                        animate={{ x: "100vw" }}
                        transition={{ repeat: Infinity, duration: 140, ease: "linear", delay: 30 }}
                    >
                        <svg width="220" height="110" viewBox="0 0 100 50" fill="white" className="drop-shadow-sm">
                            <path d="M 25 25 a 15 15 0 0 1 25 -10 a 20 20 0 0 1 35 10 a 10 10 0 0 1 0 20 l -55 0 a 15 15 0 0 1 -5 -20 z" />
                        </svg>
                    </motion.div>

                    {/* Cloud 6 (High Density - Opposite) */}
                    <motion.div
                        className="absolute top-[45%] opacity-50 scale-90"
                        initial={{ x: "120vw" }}
                        animate={{ x: "-50vw" }}
                        transition={{ repeat: Infinity, duration: 130, ease: "linear", delay: 3 }}
                    >
                        <svg width="150" height="80" viewBox="0 0 100 50" fill="white" className="drop-shadow-sm" style={{ transform: 'scaleX(-1)' }}>
                            <path d="M 25 25 a 15 15 0 0 1 25 -10 a 20 20 0 0 1 35 10 a 10 10 0 0 1 0 20 l -55 0 a 15 15 0 0 1 -5 -20 z" />
                        </svg>
                    </motion.div>
                </>
            )}
        </div>
    );
}
