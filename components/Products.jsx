'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Products() {
  const products = [
    {
      name: 'Lightning Fast',
      description: 'Optimized performance with sub-millisecond response times and global CDN delivery.',
      image: '/feature-lightning.jpg',
      color: 'from-purple-500 to-pink-500',
      accent: '#a855f7',
    },
    {
      name: 'Enterprise Security',
      description: 'Bank-level encryption, compliance ready, and trusted by Fortune 500 companies.',
      image: '/feature-security.jpg',
      color: 'from-cyan-500 to-blue-500',
      accent: '#06b6d4',
    },
    {
      name: 'Instant Scaling',
      description: 'Auto-scaling infrastructure that grows with your business seamlessly.',
      image: '/feature-scaling.jpg',
      color: 'from-orange-500 to-red-500',
      accent: '#f97316',
    },
    {
      name: 'Advanced Analytics',
      description: 'Real-time insights and comprehensive metrics for data-driven decisions.',
      image: '/feature-analytics.jpg',
      color: 'from-green-500 to-emerald-500',
      accent: '#22c55e',
    },
  ]

  return (
    <section id="products" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0a0a0a] to-[#1a1a2e] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-40 -right-40 w-80 h-80 border border-purple-500/10 rounded-full"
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
            <span className="gradient-text">Our Powerful Features</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Comprehensive solutions built with cutting-edge technology to accelerate your growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -15, scale: 1.02 }}
              className="group relative rounded-2xl overflow-hidden glass p-6 hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              {/* Image Background */}
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-40 group-hover:opacity-50 transition-opacity duration-300`} />
              </div>

              {/* Content */}
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex-1" />
                <div className="backdrop-blur-md bg-black/50 p-6 rounded-xl">
                  <motion.div
                    className="w-12 h-12 rounded-lg bg-gradient-to-br mb-4"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${product.accent}, rgba(6, 182, 212, 0.5))`,
                      boxShadow: `0 0 20px ${product.accent}40`,
                    }}
                  />

                  <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{product.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
