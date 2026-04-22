import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null); // 'success' or 'error'

  const socials = [
    { name: 'whatsapp', link: 'https://wa.me/qr/CSBGEZRUM27GE1' },
    { name: 'instagram', link: 'https://www.instagram.com/the_idiot_with_a_plan?igsh=NGNnZTd3dTdiZ2Vv' },
    { name: 'behance', link: 'https://www.behance.net/aravindraj18' },
    { name: 'x', link: 'https://www.linkedin.com/in/aravind-s-raj--/' },
    { name: 'linkedin', link: 'https://www.linkedin.com/in/aravind-s-raj--/' }
  ];

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    // Replace these with your actual IDs
    const SERVICE_ID = "service_xxxxxx";  // From Email Services tab
    const TEMPLATE_ID = "template_xxxxxx"; // From Email Templates tab
    const PUBLIC_KEY = "your_public_key_here"; // From Account -> General tab

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then((result) => {
          console.log(result.text);
          setStatus('success');
          setIsSending(false);
          form.current.reset(); // Clears the form after success
          setTimeout(() => setStatus(null), 5000); // Hides success message after 5s
      }, (error) => {
          console.log(error.text);
          setStatus('error');
          setIsSending(false);
          setTimeout(() => setStatus(null), 5000);
      });
  };

  return (
    <section id="contact" className="bg-gray-50 dark:bg-[#0A0A0A] py-20 px-6 lg:px-20 overflow-hidden relative transition-colors duration-500">
      <div className="container mx-auto max-w-[1200px]">
        
        {/* Header Section */}
        <div className="text-center mb-16 relative">
          <h1 className="absolute inset-0 text-black/[0.03] dark:text-white/[0.03] text-5xl md:text-9xl font-black uppercase pointer-events-none select-none flex justify-center items-center">
            Contact Me
          </h1>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black text-black dark:text-white uppercase leading-tight transition-colors">
              Let's <span className="text-[#81FF28]">Connect</span> 
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* Form Side */}
          <form ref={form} onSubmit={sendEmail} className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-black dark:text-white text-sm font-bold ml-1 uppercase tracking-wider">Your Name *</label>
              <input 
                name="user_name" // Matches {{user_name}} in EmailJS
                required
                type="text" 
                placeholder="Ex. John Doe"
                className="bg-white dark:bg-[#111111] border border-black/10 dark:border-white/10 rounded-xl px-4 py-4 text-black dark:text-white focus:border-[#81FF28] outline-none transition-all placeholder:text-gray-400"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-black dark:text-white text-sm font-bold ml-1 uppercase tracking-wider">Email *</label>
              <input 
                name="user_email" // Matches {{user_email}} in EmailJS
                required
                type="email" 
                placeholder="example@gmail.com"
                className="bg-white dark:bg-[#111111] border border-black/10 dark:border-white/10 rounded-xl px-4 py-4 text-black dark:text-white focus:border-[#81FF28] outline-none transition-all placeholder:text-gray-400"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-black dark:text-white text-sm font-bold ml-1 uppercase tracking-wider">Phone</label>
              <input 
                name="user_phone"
                type="tel" 
                placeholder="Enter Phone Number"
                className="bg-white dark:bg-[#111111] border border-black/10 dark:border-white/10 rounded-xl px-4 py-4 text-black dark:text-white focus:border-[#81FF28] outline-none transition-all placeholder:text-gray-400"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-black dark:text-white text-sm font-bold ml-1 uppercase tracking-wider">I'm Interested in</label>
              <div className="relative">
                <select name="interest" className="w-full bg-white dark:bg-[#111111] border border-black/10 dark:border-white/10 rounded-xl px-4 py-4 text-black dark:text-white focus:border-[#81FF28] outline-none appearance-none cursor-pointer">
                  <option>Web Design</option>
                  <option>App Design</option>
                  <option>UI/UX Design</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-black dark:text-white">▼</div>
              </div>
            </div>

            <div className="md:col-span-2 flex flex-col gap-2">
              <label className="text-black dark:text-white text-sm font-bold ml-1 uppercase tracking-wider">Your Message *</label>
              <textarea 
                name="message" // Matches {{message}} in EmailJS
                required
                rows="5" 
                placeholder="Enter here.."
                className="bg-white dark:bg-[#111111] border border-black/10 dark:border-white/10 rounded-xl px-4 py-4 text-black dark:text-white focus:border-[#81FF28] outline-none resize-none placeholder:text-gray-400"
              ></textarea>
            </div>

            <div className="md:col-span-2 flex flex-wrap items-center gap-4 mt-2">
              <button 
                type="submit"
                disabled={isSending}
                className="px-8 py-3 flex items-center gap-2 bg-[#81FF28] text-black text-[12px] font-black uppercase rounded-lg hover:bg-black hover:text-[#81FF28] dark:hover:bg-white dark:hover:text-black transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSending ? 'Sending...' : 'Send Message'}
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </button>

              {/* Status Indicators */}
              {status === 'success' && (
                <motion.p initial={{opacity:0}} animate={{opacity:1}} className="text-green-500 font-bold text-xs uppercase tracking-widest">
                  ✓ Message Sent to Aravind!
                </motion.p>
              )}
              {status === 'error' && (
                <motion.p initial={{opacity:0}} animate={{opacity:1}} className="text-red-500 font-bold text-xs uppercase tracking-widest">
                  ✕ Failed to send. Try again.
                </motion.p>
              )}
            </div>
          </form>

          {/* Info Sidebar Section */}
          <div className="bg-white dark:bg-[#111111] rounded-3xl border border-black/5 dark:border-white/10 overflow-hidden flex flex-col h-full shadow-xl">
            <div className="p-8 space-y-8 flex-grow">
              <div>
                <h4 className="text-[#81FF28] font-black uppercase text-xs tracking-widest mb-4">Address</h4>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm font-medium">
                  19 Rothay Road, Sheffield, UK
                </p>
              </div>

              <div>
                <h4 className="text-[#81FF28] font-black uppercase text-xs tracking-widest mb-4">Contact</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">Phone: +44 7350131474</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">Email: dreamworks1089@gmail.com</p>
              </div>

              <div>
                <h4 className="text-[#81FF28] font-black uppercase text-xs tracking-widest mb-4">Working Hours</h4>
                <div className="flex justify-between text-xs mt-2">
                  <span className="text-gray-400 font-bold">Mon - Fri</span>
                  <span className="text-black dark:text-white font-semibold">09:00 - 21:00</span>
                </div>
                <div className="flex justify-between text-xs mt-2">
                  <span className="text-gray-400 font-bold">Sat - Sun</span>
                  <span className="text-black dark:text-white font-semibold">11:00 - 18:00</span>
                </div>
              </div>
            </div>

            {/* Social Footer */}
            <div className="bg-[#81FF28] p-8">
              <h4 className="text-black font-black uppercase text-[10px] tracking-widest mb-6">Stay Connected</h4>
              <div className="flex flex-wrap gap-3">
                {socials.map((social) => (
                  <a 
                    key={social.name} 
                    href={social.link} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-black rounded-full flex items-center justify-center transition-transform hover:-translate-y-1"
                  >
                    <div 
                      className="w-5 h-5 bg-[#81FF28]"
                      style={{
                        maskImage: `url(https://unpkg.com/simple-icons@v11/icons/${social.name}.svg)`,
                        WebkitMaskImage: `url(https://unpkg.com/simple-icons@v11/icons/${social.name}.svg)`,
                        maskRepeat: 'no-repeat', maskPosition: 'center', maskSize: 'contain'
                      }}
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;