'use client'

import { useEffect, useState } from 'react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#plan', label: 'Plan' },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 z-50 w-full border-b transition-all ${
      isScrolled ? 'border-white/20 bg-black/85 backdrop-blur-md' : 'border-transparent bg-transparent'
    }`}>
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-end px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-end gap-6 text-sm uppercase tracking-[0.12em] text-white/80">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-white">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
