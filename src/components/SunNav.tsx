"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Experience", path: "/experience" },
    { name: "Projects", path: "/projects" },
    { name: "Education", path: "/education" },
    { name: "Contact", path: "/contact" },
];

export default function SunNav() {
    const [isOpen, setIsOpen] = useState(true);
    const pathname = usePathname();

    // Settings for radial layout
    const radius = 320; // The length of the rays

    return (
        <div className="fixed top-12 left-12 z-50">
            {/* SVG for drawing the rays connecting sun to badges */}
            <svg className="absolute top-8 left-8 overflow-visible pointer-events-none -z-10">
                <AnimatePresence>
                    {isOpen &&
                        navItems.map((item, i) => {
                            const angle = (90 / (navItems.length - 1)) * i;
                            const angleRad = (angle * Math.PI) / 180;
                            const targetX = Math.cos(angleRad) * radius;
                            const targetY = Math.sin(angleRad) * radius;
                            const isActive = pathname === item.path || (item.path !== "/" && pathname?.startsWith(item.path));

                            return (
                                <motion.line
                                    key={`line-${item.name}`}
                                    x1={0}
                                    y1={0}
                                    initial={{ x2: 0, y2: 0, opacity: 0 }}
                                    animate={{ x2: targetX, y2: targetY, opacity: 1 }}
                                    exit={{ x2: 0, y2: 0, opacity: 0 }}
                                    transition={{ duration: 0.4, delay: i * 0.05, ease: "easeOut" }}
                                    stroke={isActive ? "#EA580C" : "#FACC15"}
                                    strokeWidth="2"
                                    className="drop-shadow-[0_0_4px_rgba(250,204,21,0.6)]"
                                />
                            );
                        })}
                </AnimatePresence>
            </svg>

            {/* Badges for Links */}
            <div className="absolute top-8 left-8 z-40">
                <AnimatePresence>
                    {isOpen &&
                        navItems.map((item, i) => {
                            const angle = (90 / (navItems.length - 1)) * i;
                            const angleRad = (angle * Math.PI) / 180;
                            const targetX = Math.cos(angleRad) * radius;
                            const targetY = Math.sin(angleRad) * radius;
                            const isActive = pathname === item.path || (item.path !== "/" && pathname?.startsWith(item.path));

                            // We want to offset the items slightly so they center on the ray's end
                            return (
                                <motion.div
                                    key={`badge-${item.name}`}
                                    className="absolute flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2"
                                    initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: angle }}
                                    animate={{ x: targetX, y: targetY, scale: 1, opacity: 1, rotate: angle }}
                                    exit={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: angle }}
                                    transition={{
                                        duration: 0.4,
                                        delay: i * 0.05,
                                        type: "spring",
                                        stiffness: 260,
                                        damping: 20,
                                    }}
                                    style={{
                                        left: 0,
                                        top: 0,
                                        marginLeft: "-50%",
                                        marginTop: "-2rem" // offset it further up so it sits "above" the line
                                    }}
                                >
                                    <Link
                                        href={item.path}
                                        onClick={() => setIsOpen(false)}
                                        className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium shadow-md backdrop-blur-md transition-all duration-300 flex items-center gap-2 border ${isActive
                                            ? "bg-orange-50/90 border-orange-200 text-orange-600 shadow-[0_4px_12px_rgba(234,88,12,0.2)]"
                                            : "bg-white/80 border-yellow-100 text-gray-700 hover:bg-yellow-50 hover:text-yellow-600 hover:border-yellow-300 hover:shadow-[0_4px_12px_rgba(250,204,21,0.2)]"
                                            }`}
                                        style={{
                                            transform: "translate(-50%, -50%)" // Make absolute center truly center
                                        }}
                                    >
                                        {isActive && (
                                            <span className="w-2 h-2 rounded-full bg-orange-600 shadow-[0_0_8px_#EA580C]"></span>
                                        )}
                                        {item.name}
                                    </Link>
                                </motion.div>
                            );
                        })}
                </AnimatePresence>
            </div>

            {/* Sun Trigger */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative z-50 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-yellow-300 to-yellow-500 shadow-[0_0_20px_rgba(250,204,21,0.5)] transition-transform hover:scale-105"
                aria-label="Toggle Navigation"
            >
                {/* Spinning Dashed Border */}
                <div
                    className="absolute -inset-2 rounded-full border-2 border-dashed border-yellow-400 opacity-80"
                    style={{ animation: "spin 12s linear infinite" }}
                />
                {/* Core Sun */}
                <div className="h-8 w-8 rounded-full bg-yellow-100 shadow-[inset_0_0_8px_rgba(250,204,21,0.8)]" />
            </button>
        </div>
    );
}
