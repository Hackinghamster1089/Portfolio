import React from 'react';
import { motion } from 'framer-motion';

// --- 1. IMPORT LOCAL IMAGES ---
import adiyogaImg from '../assets/elmore.png';
import avtrImg from '../assets/cascade.png';
import kiaImg from '../assets/mesa.png';
import estelleImg from '../assets/rivers.png';

const projectsData = [
    { 
        id: 1, 
        image: adiyogaImg, 
        name: 'Adiyoga', 
        description: 'Adi Yoga | Website UI UX Design | Figma', 
        tools: ['figma', 'react', 'vuedotjs'], 
        url: 'https://www.behance.net/gallery/192065759/Adi-Yoga-Website-UI-UX-Design-Figma', 
        className: 'lg:col-span-1 lg:row-span-2' 
    },
    { 
        id: 2, 
        image: avtrImg, 
        name: 'AVTR V3', 
        description: 'AVTR V3 | Drone Website | UI UX Design', 
        tools: ['openai', 'framer'], 
        url: 'https://www.behance.net/gallery/192809465/AVTR-V3-Drone-Website-UI-UX-Design', 
        className: 'lg:col-span-1 lg:row-span-1' 
    },
    { 
        id: 3, 
        image: kiaImg, 
        name: 'KIA Connect', 
        description: 'Mobile Application UI Concept | Figma', 
        tools: ['tailwindcss', 'adobexd'], 
        url: 'https://www.behance.net/gallery/180993207/KIA-Connect', 
        className: 'lg:col-span-1 lg:row-span-1' 
    },
    { 
        id: 4, 
        image: estelleImg, 
        name: 'Estelle', 
        description: 'Estelle | Boutique Mobile App | UI UX Design Case Study', 
        tools: ['figma', 'javascript'], 
        url: 'https://www.behance.net/gallery/191657465/Estelle-Boutique-Mobile-App-UI-UX-Design-Case-Study', 
        className: 'lg:col-span-2 lg:row-span-1' 
    }
];

const ProjectCard = ({ project, index }) => {
    const isFirstCard = project.id === 1;

    const cardVariants = {
        hidden: { 
            opacity: 0, 
            x: isFirstCard ? -70 : 0, 
            y: isFirstCard ? 0 : 40 
        },
        visible: { 
            opacity: 1, 
            x: 0, 
            y: 0 
        }
    };

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={cardVariants}
            transition={{ 
                delay: index * 0.1, 
                duration: 0.8, 
                ease: [0.22, 1, 0.36, 1] 
            }}
            whileHover="hovered"
            className={`group relative ${project.className} flex flex-col cursor-pointer p-[1px] min-h-[300px]`}
        >
            {/* Dynamic Border: Subtle dark in light mode, subtle white in dark mode */}
            <motion.div 
                className="absolute inset-0 rounded-xl border border-black/5 dark:border-white/10 z-0 pointer-events-none transition-colors duration-300 group-hover:border-[#81FF28]"
                variants={{ hovered: { boxShadow: "0 10px 30px rgba(129, 255, 40, 0.1)" } }}
            />

            {/* Dynamic Card Background: Off-white in light mode, Deep black in dark mode */}
            <div className="relative w-full h-full bg-[#F5F5F5] dark:bg-[#111111] rounded-[11px] z-10 overflow-hidden flex flex-col transition-colors duration-500">
                <motion.img 
                    src={project.image} 
                    alt={project.name} 
                    className="absolute inset-0 w-full h-full object-cover opacity-90 dark:opacity-75 transition-opacity duration-500 group-hover:opacity-100"
                    variants={{ hovered: { scale: 1.05 } }}
                />
                
                {/* Gradient: Dark gradient helps text visibility in both modes */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-20" />
                
                <div className="mt-auto relative p-6 z-30">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold text-white uppercase tracking-tight group-hover:text-[#81FF28] transition-colors">
                            {project.name}
                        </h3>
                        
                        <div className="flex -space-x-1">
                            {project.tools.map((tool, i) => (
                                <div 
                                    key={i} 
                                    className="w-6 h-6 bg-[#81FF28] rounded-full border border-white dark:border-black flex items-center justify-center"
                                    style={{
                                        maskImage: `url(https://unpkg.com/simple-icons@v11/icons/${tool}.svg)`,
                                        WebkitMaskImage: `url(https://unpkg.com/simple-icons@v11/icons/${tool}.svg)`,
                                        maskRepeat: 'no-repeat', maskPosition: 'center', maskSize: '60%',
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    <p className="text-gray-200 dark:text-gray-300 text-xs leading-relaxed mb-4 line-clamp-2">
                        {project.description}
                    </p>
                    
                    <div className="flex justify-end">
                        <a 
                            href={project.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="px-5 py-2 flex items-center gap-2 bg-[#81FF28] text-black text-[10px] font-black uppercase rounded-lg hover:bg-white transition-all duration-300 z-50 shadow-lg"
                        >
                            Live
                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
                                <line x1="7" y1="17" x2="17" y2="7"></line>
                                <polyline points="7 7 17 7 17 17"></polyline>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const ProjectsSection = () => {
    return (
        // Wrapper: White in light mode, Dark gray in dark mode
        <section id="projects" className="bg-white dark:bg-[#0A0A0A] w-full pt-6 pb-24 px-6 lg:px-20 overflow-hidden transition-colors duration-500">
            <div className="container mx-auto max-w-[1200px]">
                <header className="mb-10 flex justify-end text-right">
                    <motion.h2 
                        initial={{ opacity: 0, x: 60 }} 
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        // Header: Black in light mode, White in dark mode
                        className="text-5xl md:text-7xl font-black text-black dark:text-white uppercase tracking-tighter"
                    >
                        My <span className="text-[#81FF28]">Projects</span>
                    </motion.h2>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 gap-6 min-h-[600px]">
                    {projectsData.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;