"use client";

import React from "react";
import Hills from "./Hills";
import Clouds from "./Clouds";
import Birds from "./Birds";

export default function BackgroundScene({ density = "normal" }: { density?: "normal" | "high" }) {
    return (
        <div className="fixed inset-0 pointer-events-none z-[-10] overflow-hidden">
            {/* Sky placeholder */}
            <div className="absolute inset-0 bg-gradient-to-b from-sky-100/40 to-transparent" />

            {/* Nature elements */}
            <div className="relative w-full h-full">
                <Clouds density={density} />
                <Birds density={density} />
                <Hills />
            </div>
        </div>
    );
}
