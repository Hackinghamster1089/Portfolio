import { motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Work', link: '#projects' },
    { name: 'About', link: '#about' },
    { name: 'Skills', link: '#skills' },
    { name: 'Contact', link: '#contact' },
  ];

  // Logic for the specific #81FF28 color scheme
  const colors = darkMode
    ? {
        navBg: 'bg-black/40 border-b border-white/5',
        textPrimary: 'text-white',
        textSecondary: 'text-zinc-400',
        textActive: 'text-[#81FF28]',
        btnBg: 'bg-[#81FF28]',
        btnText: 'text-black',
        icon: 'text-[#81FF28]'
      }
    : {
        // LIGHT MODE - Now using your requested Neon Green
        navBg: 'bg-[#81FF28]', 
        textPrimary: 'text-black',
        textSecondary: 'text-black/70',
        textActive: 'text-black font-bold',
        btnBg: 'bg-black', // Black button pops best on green
        btnText: 'text-white',
        icon: 'text-black'
      };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${colors.navBg} ${darkMode ? 'backdrop-blur-xl' : ''}`}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">

        {/* Logo */}
        <motion.a href="/" className="flex items-center">
          <span className={`text-2xl font-black tracking-tighter ${colors.textPrimary} uppercase`}>
            Portfolio<span className={darkMode ? "text-[#81FF28]" : "text-black/30"}>.</span>
          </span>
        </motion.a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-10">
        {navItems.map((item) => (
  <a
    key={item.name}
    href={item.link}
    onClick={() => setActiveSection(item.name.toLowerCase())}
    className="group relative"
  >
    <span className={`text-sm font-medium tracking-wide transition-colors duration-300 ${
      activeSection === item.name.toLowerCase() 
        ? colors.textActive 
        : `${colors.textSecondary} ${darkMode ? 'group-hover:text-[#81FF28]' : 'group-hover:text-white'}`
    }`}>
      {item.name}
    </span>
    {activeSection === item.name.toLowerCase() && (
      <motion.div 
        layoutId="dot" 
        className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${darkMode ? 'bg-[#81FF28]' : 'bg-black'}`} 
      />
    )}
  </a>
))}

          <div className={`h-4 w-[1px] mx-2 ${darkMode ? 'bg-white/10' : 'bg-black/10'}`} />

          <button onClick={toggleDarkMode} className="p-2 transition-transform active:scale-90">
            {darkMode ? <Sun size={18} className={colors.icon} /> : <Moon size={18} className={colors.icon} />}
          </button>

          <SpotlightButton btnBg={colors.btnBg} btnText={colors.btnText} darkMode={darkMode} />
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center space-x-4">
          <button onClick={toggleDarkMode} className={colors.textPrimary}>
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={colors.textPrimary}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </nav>
  );
};

const SpotlightButton = ({ btnBg, btnText, darkMode }) => {
  const btnRef = useRef(null);
  const spanRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!btnRef.current || !spanRef.current) return;
      
      const rect = btnRef.current.getBoundingClientRect();
      // Precise calculation: Mouse position minus the button's left offset
      const x = e.clientX - rect.left;
      const left = `${(x / rect.width) * 100}%`;
      
      spanRef.current.animate({ left }, { duration: 250, fill: "forwards" });
    };

    const handleMouseLeave = () => {
      if (spanRef.current) {
        spanRef.current.animate({ left: "50%" }, { duration: 100, fill: "forwards" });
      }
    };

    const btn = btnRef.current;
    if (btn) {
      btn.addEventListener("mousemove", handleMouseMove);
      btn.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (btn) {
        btn.removeEventListener("mousemove", handleMouseMove);
        btn.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);

  return (
    <motion.a
      href="#contact"
      ref={btnRef}
      className={`relative overflow-hidden rounded-sm ${btnBg} ${btnText} w-64 py-3 text-sm font-bold tracking-widest shadow-lg flex justify-center items-center transition-colors duration-300`}
    >
      <span className="pointer-events-none relative z-10">
        GET IN TOUCH
      </span>
      <span
        ref={spanRef}
        // If dark mode: Green glow on White button
        // If light mode: White glow on Black button (to pop against Green nav)
        className={`pointer-events-none absolute left-[50%] top-[50%] h-40 w-40 -translate-x-[50%] -translate-y-[50%] rounded-full blur-[32px] transition-colors duration-300 ${
          darkMode ? 'bg-white opacity-40' : 'bg-[#81FF28] opacity-40'
        }`}
      />
    </motion.a>
  );
};

export default Navbar;