import React from 'react';
import { motion } from 'framer-motion';
import logo from '../assets/logo.png'

const RabbitSection = ({ darkMode }) => {
  // The text you want to rotate
  const rotatingText = "|INNOVATION|CHASING THE NEON RABBIT ";

  return (
    <section className="bg-white dark:bg-[#0A0A0A] py-24 px-6 overflow-hidden transition-colors duration-500">
      <div className="container mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">

          {/* Left Column Text */}
          <div className="order-2 lg:order-1 space-y-4">
            <p className="text-gray-400 dark:text-gray-500 text-sm md:text-base leading-relaxed uppercase tracking-tighter font-medium">
              I follow ideas into places <br />
              that shift as I step into them. <br />
              Paths appear, vanish, <br />
              reappear somewhere else. <br />
              Some lead to clarity. Some <br />
              lead to noise.
            </p>
            <p className="text-black dark:text-white font-black uppercase text-sm md:text-base tracking-tighter transition-colors">
              Both keep the rabbit moving.
            </p>
          </div>

          {/* Center Column: Rotating Text & Rabbit */}
          <div className="order-1 lg:order-2 flex justify-center items-center relative">
            <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">

              {/* Rotating Circular Text */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                  <defs>
                    <path
                      id="circlePath"
                      d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    />
                  </defs>
                  <text fill="currentColor" className="text-[#81FF28] font-black uppercase text-[7.5px] tracking-[2px]">
                    <textPath xlinkHref="#circlePath">
                      {rotatingText}
                    </textPath>
                  </text>
                </svg>
              </motion.div>

              {/* Central Rabbit Icon */}
              <div className="relative z-10 w-24 h-24 md:w-32 md:h-32 flex items-center justify-center">
                <img
                  src={logo} // Assuming 'about' is the asset name you imported
                  alt="Rabbit Icon"
                  className="w-full h-full object-contain filter drop-shadow-[0_0_10px_rgba(129,255,40,0.3)]"
                />
              </div>
            </div>
          </div>

          {/* Right Column Text */}
          <div className="order-3 lg:order-3 text-right space-y-4">
            <p className="text-gray-400 dark:text-gray-500 text-sm md:text-base leading-relaxed uppercase tracking-tighter font-medium ml-auto max-w-[300px]">
              I chase the things that <br />
              change direction without <br />
              warning. A line bends. A <br />
              thought splits. A shape <br />
              becomes something it wasn't <br />
              meant to be. I stay with it <br />
              until it reveals a reason to follow.
            </p>
            <p className="text-black dark:text-white font-black uppercase text-sm md:text-base tracking-tighter transition-colors">
              The rabbit is never still.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default RabbitSection;