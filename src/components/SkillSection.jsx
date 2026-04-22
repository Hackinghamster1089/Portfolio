import React from 'react';
import { motion } from 'framer-motion';

const CertificateLogo = ({ darkMode }) => (
    <div className={`flex items-center justify-center p-2 rounded-full border-2 transition-all duration-300 
        ${darkMode 
            ? 'bg-[#0A0A0A] border-[#81FF28]/30 group-hover:bg-[#81FF28]' 
            : 'bg-white border-black/10 group-hover:bg-black group-hover:border-black'}`}>
        <svg className="w-4 h-4 transition-colors duration-300" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" 
                stroke={darkMode ? "#81FF28" : "#81FF28"} 
                className={darkMode ? "group-hover:stroke-black" : "group-hover:stroke-white"} 
                strokeWidth="2" 
            />
            <path d="M12 6L14.5 9L17.5 10L15.5 12.5L16 15.5L12 14L8 15.5L8.5 12.5L6.5 10L9.5 9L12 6Z" 
                fill={darkMode ? "#81FF28" : "#81FF28"} 
                className={darkMode ? "group-hover:fill-black" : "group-hover:fill-white"} 
            />
        </svg>
    </div>
);

const SkillSection = ({ darkMode }) => {
    const cutPath = "polygon(0% 0%, 90% 0%, 100% 10%, 100% 100%, 10% 100%, 0% 90%)";

    const skillsList = [
        { name: 'UI/UX Design', description: 'Crafting intuitive, high-fidelity digital experiences. Leveraging six years of expertise to bridge the gap between complex functionality and luxury aesthetics.', platform: 'Figma Expert' },
        { name: 'Front-End Design', description: 'Building high-performance, responsive web applications. I specialize in React, Tailwind CSS, and Framer Motion to create seamless, interactive digital experiences.', platform: 'React Specialist' },
        { name: 'Figma Designer', description: 'Mastering high-fidelity prototyping and design systems. I create scalable, pixel-perfect assets and interactive layouts that streamline the transition from concept to development.', platform: 'Design Pro' },
        { name: 'Framer Motion', description: 'Bringing interfaces to life with production-ready animations. I specialize in tactile interactions and scroll-based triggers to enhance digital storytelling and engagement.', platform: 'Animation Expert' },
        { name: 'Website Developer', description: 'Deploying robust, SEO-optimized web platforms. I focus on clean code architecture and performance to ensure fast, reliable, and accessible user experiences.', platform: 'Full-Stack' },
        { name: 'Adobe Suite', description: 'Expertise in Photoshop and Illustrator for visual branding. I craft high-quality assets and custom graphics that complement and elevate modern UI designs.', platform: 'Creative Cloud' }
    ];

    // Animation configs
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 50, scale: 0.9 },
        visible: { 
            opacity: 1, y: 0, scale: 1, 
            transition: { type: "spring", stiffness: 100, damping: 15, duration: 0.6 } 
        },
    };

    return (
        <section 
            id="skills" 
            className={`py-24 px-6 lg:px-20 min-h-screen flex items-center justify-center transition-colors duration-500 overflow-hidden
            ${darkMode ? 'bg-[#0A0A0A] text-white' : 'bg-[#F2F2F2] text-black'}`}
        >
            <div className="container mx-auto max-w-[1300px] flex flex-col lg:flex-row gap-8 lg:gap-12 items-center lg:items-stretch">

                {/* HEADER */}
                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="lg:flex items-center justify-center hidden"
                >
                    <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase [writing-mode:vertical-lr] rotate-180 py-4 pr-16 leading-none">
                        My <span className={darkMode ? "text-[#81FF28]" : "text-[#81FF28]"}>Skills</span>
                    </h2>
                </motion.div>

                {/* GRID */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 flex-grow"
                >
                    {skillsList.map((skill, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
                            className={`group relative flex flex-col px-7 py-12 rounded-xl transition-all duration-500 cursor-default
                                ${darkMode ? 'bg-white/[0.04] backdrop-blur-3xl' : 'bg-white shadow-xl shadow-black/5'}`}
                            style={{ clipPath: cutPath }}
                        >

                            {/* NEON / DARK BORDER */}
                            <div className="absolute inset-0 pointer-events-none">
                                <svg width="100%" height="100%" className="absolute inset-0 overflow-visible">
                                    <path
                                        d="M 2 2 L 90% 2 L 98% 10% L 98% 98% L 10% 98% L 2 90% Z"
                                        fill="none"
                                        stroke={darkMode ? "#81FF28" : "#000000"}
                                        strokeWidth="3"
                                        strokeLinejoin="round"
                                        strokeLinecap="round"
                                        strokeOpacity={darkMode ? "0.2" : "0.1"}
                                        className="group-hover:stroke-opacity-100 transition-all duration-500 group-hover:drop-shadow-[0_0_8px_#81FF28]"
                                        vectorEffect="non-scaling-stroke"
                                    />
                                </svg>
                            </div>

                            {/* Content */}
                            <div className="relative z-10 w-full flex flex-col h-full justify-between">
                                <div className="flex items-start justify-between gap-4 mb-4">
                                    <h3 className={`text-xl font-bold leading-tight transition-colors duration-300 
                                        ${darkMode ? 'group-hover:text-[#81FF28]' : 'group-hover:text-[#81FF28]'}`}>
                                        {skill.name}
                                    </h3>
                                    <div className="flex-shrink-0">
                                        <CertificateLogo darkMode={darkMode} />
                                    </div>
                                </div>

                                <p className={`text-sm leading-relaxed mb-6 transition-colors duration-300
                                    ${darkMode ? 'text-gray-400 group-hover:text-white' : 'text-zinc-500 group-hover:text-black'}`}>
                                    {skill.description}
                                </p>

                                <div className={`flex items-center justify-between border-t pt-4 
                                    ${darkMode ? 'border-white/5' : 'border-black/5'}`}>
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full group-hover:animate-ping
                                            ${darkMode ? 'bg-[#81FF28] shadow-[0_0_10px_#81FF28]' : 'bg-[#81FF28] shadow-[0_0_10px_#81FF28]'}`} />
                                        <span className={`text-[10px] font-bold tracking-widest uppercase
                                            ${darkMode ? 'text-[#81FF28]' : 'text-[#81FF28]'}`}>
                                            {skill.platform}
                                        </span>
                                    </div>
                                    <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest">Active</span>
                                </div>
                            </div>

                            {/* Hover Overlay */}
                            <div className={`absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500
                                ${darkMode 
                                    ? 'bg-gradient-to-br from-[#81FF28]/5 to-transparent' 
                                    : 'bg-gradient-to-br from-black/[0.02] to-transparent'}`} 
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default SkillSection;