import React from 'react';
import { motion } from 'framer-motion';

const tools = [
  { name: 'Figma', slug: 'figma' },
  { name: 'Sketch', slug: 'sketch' },
  { name: 'Adobe XD', slug: 'adobexd' },
  { name: 'Photoshop', slug: 'adobephotoshop' },
  { name: 'Illustrator', slug: 'adobeillustrator' },
  { name: 'After Effects', slug: 'adobeaftereffects' },
  { name: 'Premiere Pro', slug: 'adobepremierepro' },
  { name: 'React', slug: 'react' },
  { name: 'Vue.js', slug: 'vuedotjs' },
  { name: 'Tailwind CSS', slug: 'tailwindcss' },
  { name: 'JavaScript', slug: 'javascript' },
  { name: 'Framer', slug: 'framer' },
  { name: 'VS Code', slug: 'visualstudiocode' },
  { name: 'Gemini', slug: 'googlegemini' },
  { name: 'ChatGPT', slug: 'openai' },
];

const ToolsMarquee = ({ darkMode }) => {
  const duplicatedTools = [...tools, ...tools, ...tools];

  const styles = {
    sectionBg: darkMode ? 'bg-[#0A0A0A]' : 'bg-[#F2F2F2]',
    border: darkMode ? 'border-white/5' : 'border-black/5',
    headingMain: darkMode ? 'text-white' : 'text-black',
    subheading: darkMode ? 'text-[#81FF28]' : 'text-black/40',
    fadeFrom: darkMode ? 'from-[#0A0A0A]' : 'from-[#F2F2F2]',
    iconDefault: darkMode 
      ? 'invert-[45%] sepia(0%) saturate(0%) brightness(90%) contrast(90%)' 
      : 'invert(0%) sepia(0%) saturate(100%) brightness(40%) contrast(100%)',
  };

  return (
    <section id="tools" className={`${styles.sectionBg} py-24 overflow-hidden border-t ${styles.border} transition-colors duration-500`}>
      
      {/* Header Section */}
      <div className="container mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className={`${styles.subheading} text-xs font-bold tracking-[0.4em] uppercase mb-3`}>
            Technical Stack
          </p>
          <h2 className={`text-5xl md:text-6xl font-black uppercase tracking-tighter ${styles.headingMain}`}>
            Tools{' '}
            <span 
              className={`transition-colors duration-500 ${
                darkMode 
                  ? 'text-[#81FF28]' 
                  : 'text-[#81FF28]'
              }`}
            >
              I USE
            </span>
          </h2>
        </motion.div>
      </div>

      {/* Marquee Section */}
      <div className="relative flex overflow-hidden group py-10">
        <div className={`absolute inset-y-0 left-0 w-32 md:w-72 bg-gradient-to-r ${styles.fadeFrom} to-transparent z-10 pointer-events-none`} />
        <div className={`absolute inset-y-0 right-0 w-32 md:w-72 bg-gradient-to-l ${styles.fadeFrom} to-transparent z-10 pointer-events-none`} />

        <motion.div
          className="flex whitespace-nowrap items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            ease: "linear",
            duration: 35,
            repeat: Infinity,
          }}
        >
          {duplicatedTools.map((tool, index) => (
            <div
              key={`${tool.slug}-${index}`}
              className="flex flex-col items-center justify-center mx-10 md:mx-14 group/item shrink-0"
            >
              <div className="relative w-14 h-14 md:w-16 md:h-16 flex items-center justify-center">
                <img
                  src={`https://unpkg.com/simple-icons@v11/icons/${tool.slug}.svg`}
                  alt={tool.name}
                  className={`w-full h-full object-contain opacity-40 transition-all duration-500 ${styles.iconDefault}
                             group-hover/item:opacity-100 group-hover/item:scale-110 
                             ${darkMode 
                                ? 'group-hover/item:[filter:invert(84%)_sepia(57%)_saturate(1148%)_hue-rotate(35deg)_brightness(1.1)_contrast(100%)_drop-shadow(0_0_6px_#81FF28)]' 
                                : 'group-hover/item:[filter:invert(84%)_sepia(57%)_saturate(1148%)_hue-rotate(35deg)_brightness(1.1)_contrast(100%)_drop-shadow(0_0_6px_#81FF28)]' 
                             }`}
                />
              </div>
              
              <span className={`mt-6 text-[9px] font-bold tracking-[0.2em] uppercase transition-colors duration-500
                                ${darkMode ? 'text-gray-600 group-hover/item:text-[#81FF28]' : 'text-gray-600 group-hover/item:text-[#81FF28]'}`}>
                {tool.name}
              </span>

              <div className={`mt-2 w-0 h-[1.5px] transition-all duration-500 group-hover/item:w-full 
                              ${darkMode ? 'bg-[#81FF28] shadow-[0_0_10px_#81FF28]' : 'bg-[#81FF28] shadow-[0_0_10px_#81FF28]'}`} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ToolsMarquee;