import { motion as Motion } from 'framer-motion'
import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'
import AboutSection from '../components/sections/AboutSection'
import ContactSection from '../components/sections/ContactSection'
import ExperienceSection from '../components/sections/ExperienceSection'
import HeroSection from '../components/sections/HeroSection'
import ProjectsSection from '../components/sections/ProjectsSection'
import SkillsSection from '../components/sections/SkillsSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import Seo from '../components/ui/Seo'
import { profile } from '../data/profile'

export default function HomePage() {
  return (
    <Motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Seo />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <a
        href={`mailto:${profile.email}`}
        className="fixed bottom-5 right-5 inline-flex items-center rounded-full bg-text px-5 py-3 text-sm font-semibold text-white shadow-halo transition hover:bg-brand"
      >
        Start a project
      </a>
    </Motion.div>
  )
}