'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'What is NextGen SaaS?',
      answer:
        'NextGen SaaS is a comprehensive platform designed to help teams build, deploy, and scale applications faster. We provide infrastructure, tools, and support to accelerate your business growth.',
    },
    {
      question: 'How secure is your platform?',
      answer:
        'Security is our top priority. We maintain SOC 2 Type II certification, use bank-level encryption, and comply with GDPR, HIPAA, and other major regulations. Your data is always protected.',
    },
    {
      question: 'What kind of support do you offer?',
      answer:
        'We offer 24/7 customer support through multiple channels including email, chat, and phone. Your dedicated account manager ensures your success.',
    },
    {
      question: 'Can I scale my usage?',
      answer:
        'Absolutely! Our auto-scaling infrastructure handles growth seamlessly. Whether you have 10 or 10 million users, we scale automatically without downtime.',
    },
    {
      question: 'What is your pricing model?',
      answer:
        'We offer flexible, transparent pricing with no hidden fees. Pay only for what you use with our usage-based pricing model. Volume discounts available for enterprise customers.',
    },
    {
      question: 'Is there a free trial?',
      answer:
        'Yes! We offer a 30-day free trial with full access to all features. No credit card required to get started. Upgrade or cancel anytime.',
    },
  ]

  return (
    <section id="faq" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#1a1a2e] to-[#0a0a0a] relative overflow-hidden">
      {/* Background animations - Updated to orange */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-40 -left-40 w-80 h-80 border border-[#E6501B]/10 rounded-full"
        />
        <motion.div
          animate={{ x: [0, 50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 right-1/3 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen blur-3xl opacity-5"
        />
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-white/10 border border-[#E6501B]/50 backdrop-blur-md text-sm font-medium text-white mb-6 glow-orange">
            Got Questions?
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-gray-400 text-lg">Everything you need to know about NextGen SaaS</p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ scale: 1.02 }}
              className="group relative"
            >
              {/* Glow effect on hover - Updated to orange */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#E6501B]/0 via-cyan-500/0 to-[#E6501B]/0 group-hover:from-[#E6501B]/20 group-hover:via-cyan-500/20 group-hover:to-[#E6501B]/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />

              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between glass rounded-xl border border-white/10 group-hover:border-white/30 transition-all duration-300"
              >
                <span className="text-left font-semibold text-white group-hover:text-[#E6501B] transition-colors">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.4, type: 'spring', stiffness: 200, damping: 20 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown size={20} className="text-[#E6501B] group-hover:text-[#E6501B] transition-colors" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -20 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -20 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 py-5 border-t border-white/10 bg-white/5">
                      <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}