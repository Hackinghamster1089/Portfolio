import { useEffect, useState } from "react"
import AOS from 'aos'
import 'aos/dist/aos.css'
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import TestimonialsPage from "./components/TestimonialsPage"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import SkillSection from "./components/SkillSection"
import Tools from "./components/Tools"
import ScrollTicker from "./components/ScrollTicker"
import RabbitSection from "./components/RabbitSection"


const App = () => {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      offset: 100,

    });
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    AOS.refresh()
  }, [darkMode])

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.classList.toggle('dark');
  };
  return (
    <div className={
      darkMode
        ? 'bg-gray-50 dark:bg-[#0A0A0A]'
        : 'bg-linear-to-br from-gray-50 to-blue-50 min-h-screen'
    }>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Hero darkMode={darkMode} />

      <About darkMode={darkMode} />
      <ScrollTicker darkMode={darkMode} />
      <SkillSection darkMode={darkMode} />
      <Tools darkMode={darkMode} />
      {/* <Skills darkMode={darkMode}/> */}
      <Projects darkMode={darkMode} />
      <TestimonialsPage darkMode={darkMode} />
      <ScrollTicker darkMode={darkMode} />
      <RabbitSection darkMode={darkMode} />
      <Contact darkMode={darkMode} />
      <Footer darkMode={darkMode} />

    </div>
  )
}
export default App
