"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import BackgroundScene from "@/components/BackgroundScene";
import { Github, ExternalLink, Leaf, Cloud } from "lucide-react";

export default function Projects() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Parallax values for drifting background elements
    const leafY1 = useTransform(scrollYProgress, [0, 1], [0, -300]);
    const leafY2 = useTransform(scrollYProgress, [0, 1], [0, -600]);
    const cloudY1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
    const cloudY2 = useTransform(scrollYProgress, [0, 1], [0, -80]);

    // 5 Unique Sample Projects following the Natural Gallery requirements
    const projectsList = [
        {
            title: "Artisan Resume Guide",
            desc: "A user-friendly resume builder that allows users to create professional resumes with ease.",
            tech: ["Next.js", "Tailwind", "Vercel"],
            techColors: "bg-amber-100/80 text-amber-800 border-amber-200" // Sand
        },
        {
            title: "AI Image Generator",
            desc: "A creative engine leveraging advanced machine learning APIs to generate breathtaking nature landscapes on demand.",
            tech: ["React", "OpenAI API", "Node.js"],
            techColors: "bg-stone-200/80 text-stone-800 border-stone-300" // Slate
        },
        {
            title: "Task Management App",
            desc: "A robust organizational tool to plant your ideas and watch them grow into completed projects.",
            tech: ["TypeScript", "Express", "MongoDB"],
            techColors: "bg-amber-100/80 text-amber-800 border-amber-200" // Sand
        },
        {
            title: "Nature Weather App",
            desc: "An ambient application parsing local meteorological data to display hyper-local, nature-themed climate reports.",
            tech: ["Next.js", "OpenWeather API"],
            techColors: "bg-emerald-100/80 text-emerald-800 border-emerald-200" // Sage Green
        },
        {
            title: "Portfolio Starter",
            desc: "A highly visual, deeply animated frontend template built specifically for developers who appreciate organic design.",
            tech: ["Next.js", "Framer Motion"],
            techColors: "bg-stone-200/80 text-stone-800 border-stone-300" // Slate
        }
    ];

    // Abstracted title animation for handwriting effect
    const HandwritingTitle = ({ text, delayOffset = 0, className = "" }: { text: string; delayOffset?: number; className?: string }) => {
        return (
            <div className={`font-cursive font-bold text-[#166534] drop-shadow-sm flex flex-wrap ${className}`}>
                {text.split("").map((char, i) => (
                    <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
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

    return (
        <main ref={containerRef} className="relative min-h-screen w-full selection:bg-emerald-200">
            {/* The base nature scene with high density clouds and birds */}
            <BackgroundScene density="high" />

            {/* Parallax Floating Leaves and Clouds */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden h-full">
                <motion.div style={{ y: leafY1 }} className="absolute top-[20%] left-[10%] text-emerald-700/20 rotate-45">
                    <Leaf size={64} />
                </motion.div>
                <motion.div style={{ y: leafY2 }} className="absolute top-[60%] right-[15%] text-emerald-700/20 -rotate-12">
                    <Leaf size={48} />
                </motion.div>
                <motion.div style={{ y: cloudY1 }} className="absolute top-[40%] right-[5%] text-white/50 scale-150">
                    <Cloud size={120} />
                </motion.div>
                <motion.div style={{ y: cloudY2 }} className="absolute top-[80%] left-[5%] text-white/40 scale-125">
                    <Cloud size={90} />
                </motion.div>
            </div>

            <div className="relative z-10 w-full min-h-screen flex flex-col items-center pt-32 pb-40 px-4 md:px-8 max-w-6xl mx-auto pointer-events-auto">

                {/* Main Page Title */}
                <div className="w-full text-center flex flex-col items-center mb-24">
                    <HandwritingTitle text="The Natural Gallery" delayOffset={0} className="text-5xl md:text-7xl lg:text-8xl justify-center pointer-events-none mb-6" />
                    <p className="font-sans text-emerald-800/80 text-lg max-w-2xl">
                        A collection of digital creations rooted in modern web technologies.
                    </p>
                </div>

                {/* The Z-Pattern Project Grid */}
                <div className="w-full flex flex-col gap-24 md:gap-32">
                    {projectsList.map((project, idx) => {
                        const isEven = idx % 2 === 0;

                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                whileHover={{ y: -10, boxShadow: "0 25px 50px -12px rgba(20, 83, 45, 0.15)" }}
                                className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} bg-white/40 backdrop-blur-md border border-white/60 rounded-3xl overflow-hidden shadow-lg transition-all duration-300 w-full`}
                            >
                                {/* Image Placeholder Side */}
                                <div className="w-full md:w-1/2 h-64 md:h-auto bg-gradient-to-br from-[#e0f2f1] to-[#f1f8e9] relative flex items-center justify-center p-8 overflow-hidden group">
                                    <Leaf size={80} className="text-emerald-800/10 absolute transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12" />
                                    {/* Inner rounded frame to suggest an image */}
                                    <div className="w-full h-full max-w-sm max-h-48 border border-emerald-900/10 rounded-2xl relative shadow-inner flex items-center justify-center bg-white/20 backdrop-blur-sm">
                                        <span className="font-sans text-emerald-800/40 text-sm font-semibold tracking-widest uppercase">Project View</span>
                                    </div>
                                </div>

                                {/* Content Side */}
                                <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-white/20">
                                    <HandwritingTitle
                                        text={project.title}
                                        delayOffset={0.2}
                                        className={`text-3xl md:text-4xl lg:text-5xl mb-6 ${isEven ? 'justify-start' : 'justify-end md:justify-start'}`}
                                    />

                                    <p className="font-sans text-gray-700 text-base md:text-lg leading-relaxed mb-8">
                                        {project.desc}
                                    </p>

                                    {/* Tech Stack Pills */}
                                    <div className={`flex flex-wrap gap-2 mb-10 ${isEven ? 'justify-start' : 'justify-start'}`}>
                                        {project.tech.map((t) => (
                                            <span
                                                key={t}
                                                className={`font-sans text-xs font-bold px-3 py-1.5 rounded-full tracking-wide border ${project.techColors}`}
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Action Links (Growing Underline) */}
                                    <div className={`flex items-center gap-6 ${isEven ? 'justify-start' : 'justify-start'}`}>
                                        <a href="#" className="group relative flex items-center gap-2 font-sans font-bold text-emerald-800 text-sm tracking-widest uppercase py-2">
                                            <Github size={18} />
                                            <span>GitHub</span>
                                            {/* Animated underborder */}
                                            <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-emerald-700 transition-all duration-300 ease-out group-hover:w-full group-hover:left-0"></span>
                                        </a>

                                        <a href="https://artisan-bay.vercel.app/" className="group relative flex items-center gap-2 font-sans font-bold text-emerald-800 text-sm tracking-widest uppercase py-2">
                                            <ExternalLink size={18} />
                                            <span>Live Demo</span>
                                            {/* Animated underborder */}
                                            <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-emerald-700 transition-all duration-300 ease-out group-hover:w-full group-hover:left-0"></span>
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </main>
    );
}
