'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

export default function About() {
  const features = [
    'Trusted by 100+ companies worldwide',
    '99.99% uptime guarantee',
    '24/7 dedicated support',
    'SOC 2 Type II certified',
  ]

  return (
    <section id="about" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#1a1a2e] to-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-sm font-medium text-white mb-6">
              🌟 About Us
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
              <span className="gradient-text">Revolutionizing</span>
              <span className="text-white"> How Teams Build</span>
            </h2>

            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              Founded in 2020, NextGen has been at the forefront of transforming how modern teams build, deploy, and scale applications. Our mission is simple: empower developers and businesses to move faster, innovate fearlessly, and achieve their wildest ambitions.
            </p>

            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              With a team of world-class engineers and designers, we're building the infrastructure that powers the future of work.
            </p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 size={20} className="text-cyan-500 flex-shrink-0" />
                  <span className="text-white">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Team Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative h-[400px] sm:h-[500px] rounded-2xl overflow-hidden"
          >
            <motion.img
              src="/about-team.jpg"
              alt="Our Team"
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

            {/* Decorative border with glow */}
            <div className="absolute inset-0 rounded-2xl border-2 border-gradient-to-r from-purple-500/50 via-cyan-500/50 to-purple-500/50" />

            {/* Decorative elements */}
            <motion.div
              animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500 rounded-full mix-blend-screen blur-3xl opacity-20"
            />
            <motion.div
              animate={{ scale: [1, 1.15, 1], rotate: [360, 180, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-20 -left-20 w-40 h-40 bg-cyan-500 rounded-full mix-blend-screen blur-3xl opacity-20"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
