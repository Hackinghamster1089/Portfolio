import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';


import shinoImg from '../assets/shinoImg.jpeg';
import resmiImg from '../assets/resmiImg.jpeg';
import SurajImg from '../assets/SurajImg.jpeg';
import arunimaImg from '../assets/arunimaImg.jpeg';
import priyankaImg from '../assets/priyankaImg.jpeg';
import ebinImg from '../assets/ebinImg.jpeg';
import maheshImg from '../assets/maheshImg.jpeg';
import roshanImg from '../assets/roshanImg.jpeg';



const allTestimonialsData = [
    {
        id: 1,
        image: shinoImg, 
        name: 'Shino KP',
        role: 'Senior Data Analyst, BVData Solutions',
        stars: 5,
        quote: 'A brilliant designer who transforms complex data into intuitive interfaces. Exceptional communication skills and a truly collaborative professional character.',
    },
    {
        id: 2,
        image: resmiImg,
        name: 'Reshmi Santosh',
        role: 'Senior HR Manager, BVData Solutions',
        stars: 5,
        quote: 'Consistently demonstrates high emotional intelligence and clear communication. A reliable team player with a sharp eye for user-centric design.',
    },
    {
        id: 3,
        image: SurajImg,
        name: 'Suraj Thankachan',
        role: 'Senior Backend Developer, BVData Solutions',
        stars: 5,
        quote: 'Seamlessly bridges design and development. His UI layouts are technically feasible, aesthetically pleasing, and communicated with absolute clarity.',
    },
    {
        id: 4,
        image: arunimaImg,
        name: 'Arunima M R',
        role: 'Senior Backend Developer, BVData Solutions',
        stars: 5,
        quote: 'Great at articulating design logic to developers. His professional demeanor and proactive communication make the entire handoff process incredibly smooth.',
    },
    {
        id: 5,
        image: priyankaImg,
        name: 'Priyanka Rajendran',
        role: 'Senior LLM Manager',
        stars: 5,
        quote: 'Innovative thinker who balances AI complexity with human-centered UX. A strong communicator who simplifies the abstract into functional designs.',
    },
    {
        id: 6,
        image: maheshImg,
        name: 'Mahesh Narayanan',
        role: 'Senior Front End Developer',
        stars: 5,
        quote: 'One of the few designers who truly understands grid systems and responsiveness. Highly professional, articulate, and a joy to collaborate with.',
    },
    {
        id: 7,
        image: ebinImg,
        name: 'Ebin Joy',
        role: 'Senior Front End Developer',
        stars: 5,
        quote: 'Exceptional talent for visual storytelling and pixel-perfect UI. His communication style is direct and effective, ensuring project goals are met.',
    },
    {
        id: 8,
        image: roshanImg,
        name: 'Roshan Lal',
        role: 'Founder at Mudheritage',
        stars: 5,
        quote: 'A visionary designer with a heart for the user. His integrity, passion, and clear communication bring immense value to any project.',
    }
];

const StarRating = ({ count }) => {
    return (
        <div className="flex gap-1">
            {[...Array(count)].map((_, i) => (
                <span key={i} className="text-[#81FF28] text-lg">★</span>
            ))}
            <span className="text-gray-500 dark:text-gray-400 text-sm ml-1 self-center">5.0</span>
        </div>
    );
};

const TestimonialCard = ({ item, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative bg-white dark:bg-[#111111] border border-black/5 dark:border-white/5 rounded-2xl p-8 h-full shadow-sm dark:shadow-none transition-colors duration-500"
        >
            <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-[#81FF28] rounded-r-full" />
            
            <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-14 h-14 rounded-full object-cover border-2 border-black/5 dark:border-white/10" />
                    <div>
                        <h4 className="text-black dark:text-white font-bold text-lg">{item.name}</h4>
                        <p className="text-gray-500 dark:text-gray-500 text-xs">{item.role}</p>
                    </div>
                </div>
                <div className="w-10 h-10 bg-gray-100 dark:bg-[#1A1A1A] rounded-full flex items-center justify-center transition-colors">
                    <div 
                        className="w-5 h-5 bg-[#81FF28]"
                        style={{
                            maskImage: 'url(https://unpkg.com/simple-icons@v11/icons/quote.svg)',
                            WebkitMaskImage: 'url(https://unpkg.com/simple-icons@v11/icons/quote.svg)',
                            maskRepeat: 'no-repeat', maskPosition: 'center', maskSize: 'contain'
                        }}
                    />
                </div>
            </div>

            <StarRating count={item.stars} />
            
            <p className="text-gray-700 dark:text-gray-400 text-sm leading-relaxed mt-4">
                "{item.quote}"
            </p>
        </motion.div>
    );
};

const Testimonial = () => {
    const [page, setPage] = useState(0);
    const totalPages = Math.ceil(allTestimonialsData.length / 2);

    useEffect(() => {
        const timer = setInterval(() => {
            setPage((prev) => (prev + 1) % totalPages);
        }, 15000);
        return () => clearInterval(timer);
    }, [totalPages]);

    const visibleItems = allTestimonialsData.slice(page * 2, (page * 2) + 2);

    return (
        <section className="bg-gray-50 dark:bg-[#0A0A0A] py-24 px-6 overflow-hidden transition-colors duration-500">
            <div className="container mx-auto max-w-[1100px]">
                
                <div className="text-center mb-16 relative">
                    <h1 className="absolute inset-0 text-black/[0.03] dark:text-white/[0.03] text-7xl md:text-9xl font-black uppercase pointer-events-none select-none -translate-y-8">
                        Feedback
                    </h1>
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 border border-[#81FF28]/30 px-3 py-1 rounded-md mb-4 bg-[#81FF28]/5">
                            <div className="w-2 h-2 bg-[#81FF28] rotate-45" />
                            <span className="text-black dark:text-white text-[10px] font-bold uppercase tracking-widest transition-colors">Colleague Feedback</span>
                            <div className="w-2 h-2 bg-[#81FF28] rotate-45" />
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-black dark:text-white uppercase leading-tight transition-colors">
                            Voices of <br />
                            <span className="text-[#81FF28]">Collaboration</span>
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[320px]">
                    <AnimatePresence mode="wait">
                        <motion.div 
                            key={page}
                            className="contents" // Grid wrapper helper
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            {visibleItems.map((item, index) => (
                                <TestimonialCard key={item.id} item={item} index={index} />
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="flex justify-center gap-2 mt-12">
                    {[...Array(totalPages)].map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setPage(i)}
                            className={`h-1 rounded-full transition-all duration-500 ${
                                i === page 
                                ? 'w-8 bg-[#81FF28]' 
                                : 'w-4 bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20'
                            }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonial;