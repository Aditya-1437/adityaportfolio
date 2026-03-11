"use client";
import React from "react";
import { motion } from "framer-motion";
import BackgroundScene from "@/components/BackgroundScene";
// We will use standard Lucide icons and give them custom nature colors
import { Code2, Braces, Database, Server, Component, Terminal, Box, Play, GitBranch, Layout, Webhook, BoxSelect } from "lucide-react";

export default function About() {
    const title1 = "Technical Mentor @ Kalvium";
    const title2 = "M.Tech Graduate";

    // Reusable staggered writing text component
    const HandwritingText = ({ text, delayOffset = 0, className = "" }: { text: string; delayOffset?: number; className?: string }) => {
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

    // Data for Tech Stack (Fruits/Rocks)
    const coreTech = [
        { name: "Java", icon: <Code2 size={32} />, color: "text-amber-700", bg: "bg-amber-100/50" }, // Earthy brown/orange
        { name: "JavaScript", icon: <Braces size={32} />, color: "text-yellow-600", bg: "bg-yellow-100/50" }, // Sun yellow
        { name: "ReactJS", icon: <Component size={32} />, color: "text-emerald-500", bg: "bg-emerald-100/50" }, // Bright green
        { name: "NodeJS", icon: <Server size={32} />, color: "text-green-700", bg: "bg-green-100/50" }, // Forest green
        { name: "NextJS", icon: <Layout size={32} />, color: "text-stone-800", bg: "bg-stone-200/50" }, // Dark rock
        { name: "MongoDB", icon: <Database size={32} />, color: "text-emerald-700", bg: "bg-emerald-100/50" }, // Leaf green
        { name: "ExpressJS", icon: <Webhook size={32} />, color: "text-stone-600", bg: "bg-stone-100/50" }, // Light rock
    ];

    const devTools = [
        { name: "Git", icon: <GitBranch size={32} />, color: "text-orange-700", bg: "bg-orange-100/50" }, // Autumn leaf
        { name: "VS Code", icon: <BoxSelect size={32} />, color: "text-cyan-700", bg: "bg-cyan-100/50" }, // Sky blue
        { name: "Docker", icon: <Box size={32} />, color: "text-sky-600", bg: "bg-sky-100/50" }, // Ocean/Sky blue
    ];

    return (
        <main className="relative min-h-screen w-full selection:bg-emerald-200">
            {/* Persist the nature scene */}
            <BackgroundScene />

            <div className="relative z-10 w-full min-h-screen flex flex-col items-center pt-32 pb-20 px-4 md:px-8 max-w-5xl mx-auto pointer-events-auto">

                {/* Header Section */}
                <div className="text-center mb-16">
                    <HandwritingText
                        text={title1}
                        delayOffset={0.5}
                        className="text-4xl md:text-5xl lg:text-6xl mb-4"
                    />
                    <HandwritingText
                        text={title2}
                        delayOffset={0.5 + (title1.length * 0.05)}
                        className="text-3xl md:text-4xl lg:text-5xl text-emerald-700/80"
                    />
                </div>

                {/* Content Section (Cloud Cards) */}
                <div className="w-full flex flex-col gap-12">

                    {/* Professional Bio Cloud */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.5, ease: "easeOut" }}
                        className="w-full bg-white/40 backdrop-blur-md shadow-lg border border-white/60 p-8 md:p-12"
                        style={{ borderRadius: "4rem 4rem 4rem 1rem" }} // Cloud-like irregular border radius
                    >
                        <h3 className="font-cursive text-3xl text-emerald-800 mb-4 ml-4">My Journey</h3>
                        <p className="font-sans text-gray-800 text-lg leading-relaxed ml-4">
                            As a <span className="font-semibold text-emerald-700">Technical Mentor at Kalvium</span>, I am dedicated to bridging the gap between academic theory and industry reality. I guide aspiring engineers through complex software development paradigms, fostering a culture of clean code and robust architectural design.
                            <br /><br />
                            Holding an <span className="font-semibold text-emerald-700">M.Tech degree</span>, my foundation is deeply rooted in strong theoretical principles, which I continually apply to modern Frontend Development. I believe in building highly interactive, accessible, and performant web experiences that feel as organic and seamless as nature itself.
                        </p>
                    </motion.div>

                    {/* Tech Stack Area */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.8, ease: "easeOut" }}
                        className="w-full bg-white/40 backdrop-blur-md shadow-lg border border-white/60 p-8 md:p-12"
                        style={{ borderRadius: "1rem 4rem 4rem 4rem" }} // Alternate cloud shape
                    >
                        <h3 className="font-cursive text-3xl text-emerald-800 mb-8 ml-4">Tools of the Trade</h3>

                        <div className="flex flex-col gap-10">
                            {/* Core Tech */}
                            <div>
                                <h4 className="font-sans text-emerald-700 font-medium mb-4 ml-4 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Core Tech
                                </h4>
                                <div className="flex flex-wrap gap-4 justify-start ml-4">
                                    {coreTech.map((tech, i) => (
                                        <motion.div
                                            key={tech.name}
                                            whileHover={{ y: -8, scale: 1.05 }}
                                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                            className={`flex flex-col items-center justify-center p-4 rounded-3xl ${tech.bg} shadow-sm border border-white/50 cursor-pointer w-24 h-28`}
                                        >
                                            <div className={`${tech.color} mb-3 drop-shadow-sm`}>
                                                {tech.icon}
                                            </div>
                                            <span className="font-sans text-xs font-semibold text-gray-700 text-center">{tech.name}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Developer Tools */}
                            <div>
                                <h4 className="font-sans text-emerald-700 font-medium mb-4 ml-4 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-stone-500"></span> Developer Tools
                                </h4>
                                <div className="flex flex-wrap gap-4 justify-start ml-4">
                                    {devTools.map((tool, i) => (
                                        <motion.div
                                            key={tool.name}
                                            whileHover={{ y: -8, scale: 1.05 }}
                                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                            className={`flex flex-col items-center justify-center p-4 rounded-3xl ${tool.bg} shadow-sm border border-white/50 cursor-pointer w-24 h-28`}
                                        >
                                            <div className={`${tool.color} mb-3 drop-shadow-sm`}>
                                                {tool.icon}
                                            </div>
                                            <span className="font-sans text-xs font-semibold text-gray-700 text-center">{tool.name}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </motion.div>

                </div>
            </div>
        </main>
    );
}
