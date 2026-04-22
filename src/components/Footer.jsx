import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socials = [
    { name: 'whatsapp', link: 'https://wa.me/qr/CSBGEZRUM27GE1' },
    { name: 'instagram', link: 'https://www.instagram.com/the_idiot_with_a_plan?igsh=NGNnZTd3dTdiZ2Vv' },
    { name: 'behance', link: 'https://www.behance.net/aravindraj18' },
    { name: 'x', link: 'https://www.linkedin.com/in/aravind-s-raj--/' }, 
    { name: 'linkedin', link: 'https://www.linkedin.com/in/aravind-s-raj--/' }
  ];

  return (
    <footer className="bg-gray-50 dark:bg-[#0A0A0A] border-t border-[#81FF28]/30 pt-12 pb-8 px-6 lg:px-20 relative transition-colors duration-500">
      <div className="container mx-auto max-w-[1200px]">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center border-b border-[#81FF28] pb-10 mb-8 transition-colors duration-500">
          
          {/* Left: Brand Identity */}
          <div className="flex flex-col items-center md:items-start space-y-2">
            <h3 className="text-xl font-black text-black dark:text-white tracking-tighter uppercase transition-colors">
              Portfolio<span className="text-[#81FF28]">.</span>
            </h3>
            <p className="text-gray-500 text-[11px] font-medium uppercase tracking-widest">
              Aravind Sivaraj
            </p>
          </div>

          {/* Center: Social Links - UPDATED MAP */}
          <div className="flex justify-center gap-3">
            {socials.map((social) => (
              <a 
                key={social.name} 
                href={social.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white dark:bg-[#111111] border border-black/5 dark:border-white/10 rounded-full flex items-center justify-center transition-all hover:border-[#81FF28] hover:-translate-y-1 group shadow-sm dark:shadow-none"
              >
                <div 
                  className="w-4 h-4 bg-gray-400 dark:bg-gray-500 group-hover:bg-[#81FF28] transition-colors"
                  style={{
                    maskImage: `url(https://unpkg.com/simple-icons@v11/icons/${social.name}.svg)`,
                    WebkitMaskImage: `url(https://unpkg.com/simple-icons@v11/icons/${social.name}.svg)`,
                    maskRepeat: 'no-repeat', 
                    maskPosition: 'center', 
                    maskSize: 'contain'
                  }}
                />
              </a>
            ))}
          </div>

          {/* Right: Direct Contact */}
          <div className="text-center md:text-right">
            <p className="text-[#81FF28] font-black uppercase text-[9px] tracking-[0.2em] mb-1">Get in touch</p>
            <a href="mailto:dreamwork1089@gmail.com" className="text-black dark:text-white text-md font-bold hover:text-[#81FF28] transition-colors">
              dreamwork1089@gmail.com
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 dark:text-gray-600 transition-colors">
          <p>© {currentYear} — ALL RIGHTS RESERVED</p>
          <div className="flex items-center gap-2">
            <span className="text-black dark:text-gray-400">DESIGNED BY</span>
            <span className="text-[#81FF28]">DREAMWORKS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;