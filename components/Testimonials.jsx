'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Aditya Yadav',
      role: 'CTO at TechFlow',
      image: '/testimonial-1.jpg',
      content: 'NextGen transformed how our team operates. We reduced deployment time by 80% and achieved unprecedented scale.',
      rating: 5,
      color: 'from-[#E6501B] to-pink-500', // Updated from purple to orange
    },
    {
      name: 'Aman katiyar',
      role: 'Founder at StartupX',
      image: '/testimonial-1.jpg',
      content: 'The support team is incredible. They understand our business and proactively help us optimize our infrastructure.',
      rating: 5,
      color: 'from-cyan-500 to-blue-500',
    },
    {
      name: 'Arpita Singh',
      role: 'Product Lead at CloudSync',
      image: '/testimonial-1.jpg',
      content: 'We trust NextGen with our mission-critical systems. Reliability and performance are unmatched in the industry.',
      rating: 5,
      color: 'from-orange-500 to-red-500',
    },
    {
      name: 'Devendra Yadav',
      role: 'VP Engineering at DataVault',
      image: '/testimonial-1.jpg',
      content: 'The ROI has been incredible. We save thousands monthly in infrastructure costs while improving performance.',
      rating: 5,
      color: 'from-green-500 to-emerald-500',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="testimonials" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0a0a0a] to-[#1a1a2e] relative overflow-hidden">
      {/* Background animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, -50, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen blur-3xl opacity-10"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Loved by <span className="gradient-text">Teams Worldwide</span>
          </h2>
          <p className="text-gray-400 text-lg">See what our customers have to say about NextGen</p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              {/* Glowing border card */}
              <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} rounded-2xl blur opacity-0 group-hover:opacity-30 transition-all duration-300 -z-10`} />

              <div className="glass rounded-2xl p-6 h-full hover:shadow-2xl transition-all duration-300 border border-white/10 group-hover:border-white/30">
                {/* Stars with stagger animation */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                    >
                      <Star size={16} className="fill-yellow-400 text-yellow-400" />
                    </motion.div>
                  ))}
                </div>

                {/* Quote with premium styling */}
                <p className="text-gray-300 mb-6 leading-relaxed text-sm italic">"{testimonial.content}"</p>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-white/10 via-white/20 to-transparent mb-4" />

                {/* Author section */}
                <div className="flex items-center gap-4">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.color} flex-shrink-0 overflow-hidden border-2 border-white/10 group-hover:border-white/30 transition-all`}
                  >
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  <div>
                    <p className="text-white font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-gray-400 text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}