'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' }
  ]

  const projectLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
    { name: 'Resume', href: 'https://drive.google.com/drive/folders/1VY-8dba8Kh5DiGBL21GNCKn1_ZeIC3CC?usp=sharing' }
  ]

  const socialLinks = [
    { icon: Github, href: 'https://github.com/nugecakep', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/muhmmdanugrah', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:muhmmdanugrahh@gmail.com', label: 'Email' },
  ]

  return (
    <footer className="relative bg-[#030303] border-t border-white/10 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-white text-black font-mono font-bold flex items-center justify-center text-sm shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                MA
              </div>
              <span className="font-bold text-lg tracking-wider text-white">
                MUHAMMAD ANUGRAH
              </span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-md leading-relaxed font-light">
              AI Engineer & Full Stack Developer dedicated to crafting high-performance intelligent solutions, robust web platforms, and normalized database systems.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-3 pt-2">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-white/[0.03] border border-white/10 rounded-xl text-zinc-400 hover:text-white hover:border-white/30 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-mono font-semibold text-white tracking-wider uppercase mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-zinc-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Portfolio & Documents */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-mono font-semibold text-white tracking-wider uppercase mb-4">
              Portfolio
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {projectLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="text-zinc-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div>
            © {currentYear} Muhammad Anugrah. All rights reserved.
          </div>
          
          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/10 hover:border-white/30 text-zinc-400 hover:text-white transition-all cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer 