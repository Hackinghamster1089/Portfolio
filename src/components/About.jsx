import about from '../assets/about.png'

const About = ({ darkMode }) => {
  return (
    <section
      id="about"
      className="min-h-screen overflow-hidden flex items-center justify-center px-4 sm:px-6"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
        <figure
          data-aos="fade-up"
          data-aos-delay="300"
          className="flex flex-wrap justify-center gap-4 relative order-2 lg:order-1"
        >
          {/* Increased parent dimensions here */}
          <div className="relative w-80 h-80 sm:w-[450px] sm:h-[450px] lg:w-[550px] lg:h-[550px]">

            {/* The background dots - adjusted inset to match larger size */}
            <div
              className="absolute -inset-10 lg:-inset-24 z-0 opacity-20"
              style={{
                backgroundImage: `radial-gradient(#81FF28 1px, transparent 1px)`,
                backgroundSize: '30px 30px',
              }}
              data-aos="zoom-in"
              data-aos-delay="600"
            />

            {/* The Foreground Image */}
            <img
              src={about}
              alt="About Image"
              className="absolute inset-0 w-full h-full object-contain z-10 transition-all duration-300 rounded-none border-none "
              data-aos="zoom-in"
              data-aos-delay="400" // Fixed typo from 'dealy'
            />
          </div>
        </figure>

        <article
          data-aos="fade-left"
          data-aos-delay="300"
          className="text-center lg:text-left relative order-1 lg:order-2"
        >
          <header>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 text-transparent bg-gradient-to-r from-[#81FF28] to-white bg-clip-text"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              About Me
            </h1>
          </header>

          <p
            className={`text-sm sm:text-base lg:text-lg xl:text-xl mb-6 sm:mb-8 leading-relaxed p-4 sm:p-6 transition-all duration-500 border-l-4 border-[#81FF28] ${darkMode
                ? 'text-gray-300 bg-transparent' // Completely clear in dark mode
                : 'text-gray-700 bg-black/5 rounded-r-2xl' // Keep a soft shape in light mode
              }`}
            data-aos="fade-up"
            data-aos-delay="500"
          >
            Experienced UI/UX Designer & Project Manager<br />
            Mastering User-Centric Designs for Engaging Digital Experiences<br />
            Adobe Suite & Figma Expert<br />
            Frontend Developer | Web Developer<br /><br />
            Greater Sheffield Area | United Kingdom
          </p>
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-6 lg:gap-8 mb-6 sm:mb-8">
            <div className="text-center" data-aos="zoom-in" data-aos-delay="600">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#81FF28]">
                5+
              </div>
              <div
                className={`text-xs sm:text-sm lg:text-base ${darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}
              >
                Education
              </div>
            </div>

            <div className="text-center" data-aos="zoom-in" data-aos-delay="650">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#81FF28]">
                6+
              </div>
              <div
                className={`text-xs sm:text-sm lg:text-base ${darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}
              >
                Years Experience
              </div>
            </div>

            <div className="text-center" data-aos="zoom-in" data-aos-delay="700">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#81FF28]">
                100+
              </div>
              <div
                className={`text-xs sm:text-sm lg:text-base ${darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}
              >
                Projects Completed
              </div>
            </div>
          </div>

          <button
            className={`w-full sm:w-auto border-2 border-[#81FF28] inline-flex items-center justify-center py-2 px-4 sm:px-6 hover:shadow-[0_0_40px_rgba(129,255,40,0.5)] rounded-lg text-base sm:text-lg font-semibold transition-all duration-300 transform ${darkMode
              ? 'text-[#81FF28] bg-[#81FF28]/10'
              : 'text-gray-800 bg-white/90'
              }`}
            data-aos="fade-up"
            data-aos-delay="800"
          >
            Learn More
          </button>
        </article>
      </div>
    </section>
  )
}

export default About
