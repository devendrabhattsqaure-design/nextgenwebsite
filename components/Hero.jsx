'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Play, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  const slides = [
    {
      title: 'Build Faster.',
      subtitle: 'Scale Smarter.',
      description: 'Empower your entire organization to create at the speed of thought, while ensuring security remains at the forefront.',
      image: '/hero-1.jpg',
    },
    {
      title: 'Enterprise Grade',
      subtitle: 'Infrastructure',
      description: 'Deploy with confidence using our world-class infrastructure trusted by leading companies worldwide.',
      image: '/hero-2.jpg',
    },
    {
      title: 'Powered by AI',
      subtitle: 'Analytics',
      description: 'Unlock insights with advanced AI-driven analytics that help you make smarter business decisions.',
      image: '/hero-3.jpg',
    },
  ]

  useEffect(() => {
    if (!isAutoPlay) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [isAutoPlay, slides.length])

  const goToSlide = (index) => {
    setCurrentSlide(index)
    setIsAutoPlay(false)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setIsAutoPlay(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setIsAutoPlay(false)
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#1a1a2e] to-[#0a0a0a]" />

      {/* Animated background elements - Updated to orange */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ y: [0, -40, 0], x: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-10 left-5 w-96 h-96 bg-[#E6501B] rounded-full mix-blend-screen blur-3xl opacity-15"
        />
        <motion.div
          animate={{ y: [0, 40, 0], x: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-10 right-5 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen blur-3xl opacity-15"
        />
      </div>

      {/* Slider Container */}
      <div className="relative z-10 w-full h-screen flex items-center">
        <div className="absolute inset-0 flex items-center justify-center">
          <AnimatePresence mode="fade">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <img
                src={slides[currentSlide].image || "/placeholder.svg"}
                alt={slides[currentSlide].title}
                className="w-full h-full object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/50" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Content */}
        <div className="relative z-20 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col items-start justify-center h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${currentSlide}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div className="mb-6">
                <span className="inline-block px-4 py-2 rounded-full bg-white/10 border border-[#E6501B]/50 backdrop-blur-md text-sm font-medium text-white glow-orange">
                  Premium SaaS Platform
                </span>
              </motion.div>

              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold mb-4 leading-tight">
                <span className="gradient-text text-balance">{slides[currentSlide].title}</span>
                <br />
                <span className="text-white">{slides[currentSlide].subtitle}</span>
              </h1>

              <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
                {slides[currentSlide].description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-[#E6501B] to-[#f59e0b] text-white font-semibold flex items-center gap-2 hover:shadow-2xl hover:shadow-[#E6501B]/50 transition-all"
                >
                  Get Started
                  <ArrowRight size={20} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-full glass text-white font-semibold flex items-center gap-2 hover:bg-white/20 transition-all"
                >
                  <Play size={20} />
                  Book Demo
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex gap-3">
          {slides.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-gradient-to-r from-[#E6501B] to-[#f59e0b] w-12' : 'bg-white/30 w-2 hover:bg-white/50'
              }`}
              whileHover={{ scale: 1.2 }}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <motion.button
          onClick={prevSlide}
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.15)' }}
          whileTap={{ scale: 0.95 }}
          className="absolute left-4 sm:left-8 top-1/2 transform -translate-y-1/2 z-20 p-3 rounded-full glass hover:bg-white/10 transition-all"
        >
          <ChevronLeft size={24} className="text-white" />
        </motion.button>

        <motion.button
          onClick={nextSlide}
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.15)' }}
          whileTap={{ scale: 0.95 }}
          className="absolute right-4 sm:right-8 top-1/2 transform -translate-y-1/2 z-20 p-3 rounded-full glass hover:bg-white/10 transition-all"
        >
          <ChevronRight size={24} className="text-white" />
        </motion.button>
      </div>
    </section>
  )
}