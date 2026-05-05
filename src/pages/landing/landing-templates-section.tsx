import { motion } from 'framer-motion'

const TEMPLATES = [
  'URL Shortener',
  'Chat System',
  'News Feed',
  'Video Streaming',
  'Rate Limiter',
  'Search Engine',
  'Notification Service',
  'E-Commerce',
  'Social Network',
  'File Storage',
]

interface LandingTemplatesSectionProps {
  onStartApp: () => void
}

export function LandingTemplatesSection({ onStartApp }: LandingTemplatesSectionProps) {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h2 className="text-3xl md:text-[42px] font-bold tracking-[-0.03em] leading-[1.15] text-[#ededef]">
            10 interview templates.
            <br />
            <span className="text-[#555]">Ready to practice.</span>
          </h2>
          <p className="mt-4 text-[15px] text-[#7c7c82] max-w-lg mx-auto leading-relaxed">
            Start with a pre-built architecture for the most common system design interview questions, then customize it your way.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {TEMPLATES.map((template) => (
            <button
              key={template}
              onClick={onStartApp}
              className="group px-4 py-2.5 rounded-xl border border-white/[0.06] bg-white/[0.015] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all text-[13px] text-[#888] hover:text-[#ededef]"
            >
              {template}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
