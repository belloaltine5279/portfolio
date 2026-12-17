import React from 'react'
import './main.css'
import { HeroSection } from './components/hero'
import { AboutSection } from './components/about'
import { TechnicalExpertiseSection } from './components/technical-expertise'
import { FeaturedProjectsSection } from './components/featured-projects'
import { EngineeringApproachSection } from './components/engineering-approach'
import { ContactSection } from './components/contact'
import { DownloadCV } from './components/download-cv'

const App = () => {
  return (
    <div className="min-h-screen bg-dark text-white">
      <HeroSection />
      <AboutSection />
      <TechnicalExpertiseSection />
      <FeaturedProjectsSection />
      <EngineeringApproachSection />
      <ContactSection />
      <DownloadCV />
    </div>
  )
}

export default App
