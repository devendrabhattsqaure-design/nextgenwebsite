'use client'

import { motion } from 'framer-motion'
import { Github, Twitter, Linkedin, Mail } from 'lucide-react'

export default function Footer() {
  const links = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Mail, href: '#', label: 'Email' },
  ]

  return (
    <footer className="border-t border-gradient-to-r from-white/10 via-white/20 to-white/10 bg-gradient-to-b from-[#0a0a0a] to-[#1a1a2e] relative overflow-hidden">
      {/* Background animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Left: Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-left"
          >
            <div className="flex items-center gap-2 justify-center md:justify-start mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#E6501B] to-[#f59e0b] flex items-center justify-center">
                <span className="text-white font-bold">N</span>
              </div>
              <h3 className="text-2xl font-bold gradient-text">NextGen</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">Powering the future of SaaS with cutting-edge technology and innovative solutions.</p>
          </motion.div>

          {/* Center: Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-center"
          >
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Products', 'Pricing', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <motion.a
                    href="#"
                    whileHover={{ color: '#E6501B', x: 5 }}
                    className="text-gray-400 hover:text-[#E6501B] text-sm transition-colors"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right: Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center md:text-right"
          >
            <h4 className="text-white font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-3 justify-center md:justify-end">
              {links.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  whileHover={{
                    scale: 1.2,
                    rotate: 10,
                    boxShadow: '0 0 20px rgba(230, 80, 27, 0.5)', 
                  }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-gradient-to-br hover:from-[#E6501B]/50 hover:to-[#f59e0b]/50 transition-all border border-white/10 hover:border-white/30"
                  aria-label={link.label}
                >
                  <link.icon size={18} className="text-white" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

       
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-8"
        />

        
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            © 2026 <a target='_blank' className='gradient-text' href='https://www.bhattsquare.com/'>BHATT SQUARE PVT. LTD.</a> All rights reserved.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex gap-4"
          >
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span className="text-gray-700">•</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <span className="text-gray-700">•</span>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}