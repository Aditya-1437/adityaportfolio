"use client";

import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
    return (
        <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ ease: "easeInOut", duration: 0.5 }}
            style={{ transformOrigin: "top left" }}
        >
            {children}
        </motion.div>
    );
}
