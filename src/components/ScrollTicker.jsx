import React from 'react';
import { motion } from 'framer-motion';

const skillItems = [
    "UX Designer",
    "UI Designer",
    "Front End Designer",
    "Figma Expert",
    "Prompt Engineer",
    "Web Developer",
    "Graphic Designer",
    "React Specialist"
];

const SquareSeparator = () => (
    // Creates a solid black square as requested
    <div className="w-2.5 h-2.5 bg-black rotate-0 flex-shrink-0" />
);

const ScrollTicker = () => {
    const tickerDuration = 30; // Seconds for one full loop

    const tickerVariants = {
        animate: {
            // Using percentage-based translation for better responsiveness
            x: ["0%", "-50%"], 
            transition: {
                x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: tickerDuration,
                    ease: "linear",
                },
            },
        },
    };

    return (
        <section className="bg-black w-full overflow-hidden">
            {/* The Main Bar */}
            <div className="bg-[#81FF28] py-4 flex items-center">
                
                <motion.div
                    className="flex items-center gap-10 whitespace-nowrap"
                    variants={tickerVariants}
                    animate="animate"
                >
                    {/* Content Block 1 */}
                    <div className="flex items-center gap-10 flex-shrink-0">
                        {skillItems.map((skill, index) => (
                            <React.Fragment key={`a-${index}`}>
                                {/* Removed font-black/font-bold for a normal weight */}
                                <h3 className="text-2xl font-medium text-black uppercase tracking-wide">
                                    {skill}
                                </h3>
                                <SquareSeparator />
                            </React.Fragment>
                        ))}
                    </div>

                    {/* Content Block 2 (Duplicate for seamless loop) */}
                    <div className="flex items-center gap-10 flex-shrink-0">
                        {skillItems.map((skill, index) => (
                            <React.Fragment key={`b-${index}`}>
                                <h3 className="text-2xl font-medium text-black uppercase tracking-wide">
                                    {skill}
                                </h3>
                                <SquareSeparator />
                            </React.Fragment>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ScrollTicker;