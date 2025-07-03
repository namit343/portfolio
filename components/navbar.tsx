'use client'

import { useState, useEffect } from 'react'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'blur-bg border-b border-gray-800' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-1 flex items-center justify-end space-x-12">
            <a href="#about" className="nav-link relative text-gray-300 hover:text-white transition-colors">
              About
              <span className="absolute left-0 bottom-0 w-full h-px rainbow-gradient transform scale-x-0 transition-transform origin-left hover:scale-x-100" />
            </a>
            <a href="#skills" className="nav-link relative text-gray-300 hover:text-white transition-colors">
              Skills
              <span className="absolute left-0 bottom-0 w-full h-px rainbow-gradient transform scale-x-0 transition-transform origin-left hover:scale-x-100" />
            </a>
            <a href="#projects" className="nav-link relative text-gray-300 hover:text-white transition-colors">
              Projects
              <span className="absolute left-0 bottom-0 w-full h-px rainbow-gradient transform scale-x-0 transition-transform origin-left hover:scale-x-100" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}

