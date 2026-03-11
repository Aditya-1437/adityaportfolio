"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function Birds({ density = "normal" }: { density?: "normal" | "high" }) {
    return (
        <div className="absolute top-0 left-0 w-full h-[80%] overflow-hidden pointer-events-none">
            {/* Bird 1 */}
            <motion.div
                className="absolute top-[15%]"
                initial={{ x: "-10vw", y: 20 }}
                animate={{ x: "110vw", y: -50 }}
                transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
            >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#2d3748" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12 Q 7 5, 12 12 Q 17 5, 22 12" />
                </svg>
            </motion.div>
            {/* Bird 2 */}
            <motion.div
                className="absolute top-[20%]"
                initial={{ x: "-20vw", y: 40 }}
                animate={{ x: "110vw", y: -10 }}
                transition={{ repeat: Infinity, duration: 45, ease: "linear", delay: 5 }}
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2d3748" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12 Q 7 5, 12 12 Q 17 5, 22 12" />
                </svg>
            </motion.div>
            {/* Bird 3 - Flying opposite direction */}
            <motion.div
                className="absolute top-[30%]"
                initial={{ x: "110vw", y: 0 }}
                animate={{ x: "-10vw", y: 30 }}
                transition={{ repeat: Infinity, duration: 55, ease: "linear", delay: 2 }}
            >
                <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#2d3748" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'scaleX(-1)' }}>
                    <path d="M2 12 Q 7 5, 12 12 Q 17 5, 22 12" />
                </svg>
            </motion.div>

            {density === "high" && (
                <>
                    {/* Bird 4 (High Density) */}
                    <motion.div
                        className="absolute top-[35%]"
                        initial={{ x: "-15vw", y: 10 }}
                        animate={{ x: "110vw", y: -60 }}
                        transition={{ repeat: Infinity, duration: 38, ease: "linear", delay: 15 }}
                    >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2d3748" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M2 12 Q 7 5, 12 12 Q 17 5, 22 12" />
                        </svg>
                    </motion.div>

                    {/* Bird 5 (High Density) */}
                    <motion.div
                        className="absolute top-[40%]"
                        initial={{ x: "115vw", y: 20 }}
                        animate={{ x: "-10vw", y: 50 }}
                        transition={{ repeat: Infinity, duration: 60, ease: "linear", delay: 12 }}
                    >
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2d3748" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'scaleX(-1)' }}>
                            <path d="M2 12 Q 7 5, 12 12 Q 17 5, 22 12" />
                        </svg>
                    </motion.div>

                    {/* Bird 6 (High Density) */}
                    <motion.div
                        className="absolute top-[50%]"
                        initial={{ x: "-30vw", y: -10 }}
                        animate={{ x: "110vw", y: -30 }}
                        transition={{ repeat: Infinity, duration: 42, ease: "linear", delay: 20 }}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2d3748" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M2 12 Q 7 5, 12 12 Q 17 5, 22 12" />
                        </svg>
                    </motion.div>
                </>
            )}
        </div>
    );
}
