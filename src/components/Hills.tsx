import React from "react";

export default function Hills() {
    return (
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
            {/* Back Hill */}
            <svg className="absolute bottom-0 w-[120%] h-auto md:w-full text-green-800/20" viewBox="0 0 1440 320" preserveAspectRatio="none">
                <path fill="currentColor" d="M0,192L80,186.7C160,181,320,171,480,186.7C640,203,800,245,960,240C1120,235,1280,181,1360,154.7L1440,128L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path>
            </svg>
            {/* Mid Hill */}
            <svg className="absolute bottom-0 w-[110%] h-auto md:w-full text-green-700/30" viewBox="0 0 1440 320" preserveAspectRatio="none">
                <path fill="currentColor" d="M0,256L60,234.7C120,213,240,171,360,149.3C480,128,600,128,720,144C840,160,960,192,1080,202.7C1200,213,1320,203,1380,197.3L1440,192L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
            </svg>
            {/* Front Hill */}
            <svg className="relative block w-full h-[30vh] md:h-auto text-green-600/40" viewBox="0 0 1440 320" preserveAspectRatio="none">
                <path fill="currentColor" d="M0,128L48,154.7C96,181,192,235,288,245.3C384,256,480,224,576,192C672,160,768,128,864,122.7C960,117,1056,139,1152,149.3C1248,160,1344,160,1392,160L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
            </svg>
        </div>
    );
}
