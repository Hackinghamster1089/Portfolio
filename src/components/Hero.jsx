import instagram from '../assets/instagram.png'
import behance from '../assets/behance.png'
import linkedin from '../assets/linkedin.png'
import github from '../assets/github.png'

import hero from '../assets/hero_ippo.jpg'
import hi from '../assets/hi.png'
import CV from '../assets/CV.pdf'
import { DownloadIcon, Mail } from 'lucide-react'

const Hero = ({ darkMode }) => {
  const socialIcons = [
    { 
      icon: instagram, 
      alt: 'Instagram', 
      url: 'https://www.instagram.com/the_idiot_with_a_plan?igsh=NGNnZTd3dTdiZ2Vv' // Your fitness brand link
    },
    { 
      icon: behance, 
      alt: 'Behance', 
      url: 'https://www.behance.net/aravindraj18' 
    },
    { 
      icon: linkedin, 
      alt: 'LinkedIn', 
      url: 'https://www.linkedin.com/in/aravind-s-raj--/' 
    },
    { 
      icon: github, 
      alt: 'GitHub', 
      url: 'https://github.com/Hackinghamster1089' 
    },
  ];
  const darkTheme = {
    textPrimary: 'text-white',
    textSecondary: 'text-gray-300',
    buttonSecondary: `
      text-white border-2 border-orange-500 
      hover:bg-orange-600
    `,
    decorativeCircle: 'bg-[#81FF28] opacity-10',
  }

  const lightTheme = {
    textPrimary: 'text-gray-900',
    textSecondary: 'text-gray-700',
    buttonSecondary: `
      text-gray-800 border-2 border-orange-500 
      hover:bg-orange-500 hover:text-white
    `,
    decorativeCircle: 'bg-[#81FF28] opacity-10',
  }

  const theme = darkMode ? darkTheme : lightTheme

  return (
    <div className="relative overflow-hidden min-h-screen flex flex-col ">
      <section
        id="home"
        data-aos="fade-up"
        data-aos-delay="250"
        className="body-font z-10"
      >
        <div className="container mx-auto flex px-4 sm:px-8 lg:px-14 py-12 lg:py-14 flex-col lg:flex-row items-center justify-between lg:mt-14 mt-14">
          {/* Text Content */}
          <div className="lg:w-1/2 w-full flex flex-col items-center lg:items-start text-center lg:text-left mb-12 lg:mb-0 lg:mt-24">
            {/* Social Icons */}
            <div className="flex justify-center lg:justify-start gap-4 sm:gap-6 mb-6 sm:mb-7 w-full">
              {socialIcons.map((social, index) => (
                <a
                key={index}
                href={social.url} // Change # to social.url
                target="_blank" // Opens in new tab
                rel="noopener noreferrer" // Security best practice
                data-aos-delay={`${400 + index * 100}`}
                className="transform hover:scale-110 transition-transform duration-300"
              >
                <img
                  src={social.icon}
                  alt={social.alt}
                  className={`w-8 h-8 sm:w-10 sm:h-10 object-contain ${
                    darkMode ? '' : 'filter brightness-75'
                  }`}
                />
              </a>
              ))}
            </div>

            <h1
              className={`title-font text-3xl sm:text-4xl lg:text-5xl mb-4 font-bold ${theme.textPrimary}`}
              data-aos="fade-up"
              data-aos-delay="500"
            >
              Hi, I'm <span className="text-[#81FF28]">Aravind</span> Sivaraj

            </h1>
            <h2 className="text-2xl font-semibold text-slate-400">
              Product <span className="text-[#ff5c00]/80">|</span> UI/UX Designer
            </h2>

            <p
              className={`mt-8 mb-6 sm:mb-8 leading-relaxed max-w-md sm:max-w-lg ${theme.textSecondary}`}
              data-aos="fade-up"
              data-aos-dela="600"
            >
              Designing for people, not just for screens.
              With 6 years of experience in UI/UX design, I bridge the gap between complex business goals
              and intuitive human experiences. I believe that great design starts with deep empathy-understanding
              the <span className="text-[#81FF28]">'why'</span> behind user behavior to create products that feel as good as they look.
            </p>

            {/* Buttons */}
            <div className="w-full pt-4 sm:pt-6">
              <div
                className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4"
                data-aos="fade-up"
                data-aos-delay="700"
              >
                <a href={CV} download="Aravind_Sivaraj_CV.pdf" className="w-full sm:w-auto">
                  <button
                    className="w-full sm:w-auto inline-flex items-center justify-center text-black bg-[#81FF28] border-0 py-3 px-6 sm:px-8 hover:shadow-[0_0_30px_rgba(129,255,40,0.5)] rounded-lg text-base sm:text-lg font-bold transition-all duration-300 transform hover:scale-105"
                  >
                    <DownloadIcon className="w-4 h-4 sm:h-5 sm:w-5 mr-2" />
                    Download CV
                  </button>
                </a>

                {/* Contact Me Button: The Elegant Dark Border Look */}
                <a href="#contact" className="w-full sm:w-auto">
                  <button
                    className="w-full sm:w-auto inline-flex items-center justify-center bg-transparent border border-[#81FF28]/50 text-[#81FF28] py-3 px-6 sm:px-8 hover:bg-[#81FF28]/10 hover:shadow-[0_0_20px_rgba(129,255,40,0.2)] rounded-lg text-base sm:text-lg font-semibold transition-all duration-300 transform hover:scale-105"
                  >
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    Contact Me
                  </button>
                </a>
              </div>
            </div>
          </div>

          {/* Image */}
          <div
            className="lg:w-1/2 w-full max-w-md lg:max-w-lg mt-8 lg:mt-0 flex justify-center"
            data-aos="fade-left"
            data-aos-delay="400"
          >
            <div className="relative w-4/5 sm:w-3/4 lg:w-full">
              <div className="relative overflow-hidden">
                <img
                  src={hero}
                  alt="Hero Image"
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>

              <img
                src={hi}
                alt="Hi icon"
                className="absolute -top-4 sm:top-4 left-6 sm:left-20 w-14 h-14 sm:w-20 sm:h-20 object-contain animate-[bounce_2s_infinite]  opacity-90 z-10"
              />
            </div>
          </div>
        </div>

        {/* Decorative Circle */}
        <div
          className={`absolute -top-20 -left-20 w-40 h-40 sm:w-64 sm:h-64 ${theme.decorativeCircle} rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-1000 hidden sm:block`}
        />
      </section>
    </div>
  )
}

export default Hero
