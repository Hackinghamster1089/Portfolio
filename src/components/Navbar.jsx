import { motion, AnimatePresence } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'About', link: '#about' },
    { name: 'Work', link: '#projects' },
    { name: 'Skills', link: '#skills' },
    { name: 'Contact', link: '#contact' },
  ];

  return (
    <>
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&display=swap');`}
      </style>

      <nav className={`fixed top-0 left-0 w-full z-[9999] h-20 flex items-center justify-between px-6 lg:px-12 transition-all ${darkMode ? 'bg-black/90 border-b border-white/10' : 'bg-[#81FF28] border-b border-black/10'} backdrop-blur-md`}>
        
        {/* Logo */}
        <div className={`text-2xl font-black uppercase tracking-tighter ${darkMode ? 'text-white' : 'text-black'}`}>
          Portfolio<span className={darkMode ? "text-[#81FF28]" : "text-white"}>.</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-10">
          {navItems.map((item) => (
            <a key={item.name} href={item.link} className={`text-sm font-bold tracking-widest uppercase transition-colors ${darkMode ? 'text-zinc-400 hover:text-[#81FF28]' : 'text-black/70 hover:text-black'}`}>
              {item.name}
            </a>
          ))}
          <button onClick={toggleDarkMode} className="p-2 transition-transform active:scale-90">
            {darkMode ? <Sun size={20} className="text-[#81FF28]" /> : <Moon size={20} className="text-black" />}
          </button>
          
          <SpotlightButton darkMode={darkMode} text="GET IN TOUCH" />
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center">
          <button onClick={() => setIsMenuOpen(true)} className={darkMode ? "text-[#81FF28]" : "text-black"}>
            <Menu size={35} />
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ backgroundColor: '#000000', position: 'fixed', inset: 0, zIndex: 10000 }}
            className="lg:hidden flex flex-col items-center justify-center"
          >
            <button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-6 text-[#81FF28]">
              <X size={40} />
            </button>

            <div className="flex flex-col items-center space-y-6 w-full px-10">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.link}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-[#81FF28] text-5xl font-black uppercase tracking-tighter active:text-white"
                >
                  {item.name}
                </motion.a>
              ))}

              <div className="pt-10 w-full flex justify-center">
                <SpotlightButton darkMode={true} text="Get In Touch" isMobile={true} onClick={() => setIsMenuOpen(false)} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const SpotlightButton = ({ darkMode, text, isMobile, onClick }) => {
  const btnRef = useRef(null);
  const spanRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!btnRef.current || !spanRef.current) return;
      const { left, top, width, height } = btnRef.current.getBoundingClientRect();
      const x = e.clientX - left;
      const y = e.clientY - top;
      
      const xPct = (x / width) * 100;
      const yPct = (y / height) * 100;

      // This is the "Previous Mode" logic that follows the cursor
      spanRef.current.animate(
        { left: `${xPct}%`, top: `${yPct}%` },
        { duration: 250, fill: "forwards" }
      );
    };

    const handleMouseLeave = () => {
      if (spanRef.current) {
        spanRef.current.animate(
          { left: "50%", top: "50%" },
          { duration: 100, fill: "forwards" }
        );
      }
    };

    const btn = btnRef.current;
    if (btn) {
      btn.addEventListener("mousemove", handleMouseMove);
      btn.addEventListener("mouseleave", handleMouseLeave);
    }
    return () => {
      btn?.removeEventListener("mousemove", handleMouseMove);
      btn?.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <motion.a
      href="#contact"
      ref={btnRef}
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      className={`relative overflow-hidden rounded-sm font-bold uppercase shadow-lg flex justify-center items-center transition-all
        ${isMobile ? 'w-full py-5 text-lg tracking-widest' : 'px-16 py-4 text-[11px] tracking-[0.3em]'}
        ${darkMode ? 'bg-[#81FF28] text-black' : 'bg-black text-white'}
      `}
    >
      <span className="relative z-10">{text}</span>
      
      {/* The Animated Glow Span */}
      <span
        ref={spanRef}
        className={`pointer-events-none absolute left-[50%] top-[50%] h-48 w-48 -translate-x-[50%] -translate-y-[50%] rounded-full blur-[30px] transition-opacity duration-300
          ${darkMode ? 'bg-white/60' : 'bg-[#81FF28]/50'}
        `}
      />
    </motion.a>
  );
};

export default Navbar;