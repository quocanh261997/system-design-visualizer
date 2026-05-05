import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface LandingCtaSectionProps {
  onStartApp: () => void
}

export function LandingCtaSection({ onStartApp }: LandingCtaSectionProps) {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 text-center">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#6366f1]/[0.06] blur-[120px] rounded-full pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h2 className="relative text-3xl md:text-[42px] font-bold tracking-[-0.03em] leading-[1.15] text-[#ededef]">
            Ace your next interview.
            <br />
            <span className="text-[#555]">Start designing now.</span>
          </h2>
          <div className="relative mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onStartApp}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#6366f1] hover:bg-[#5558e6] text-white text-[14px] font-medium transition-colors"
            >
              Open builder
              <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/[0.08] text-[#a0a0a6] hover:text-[#ededef] hover:border-white/[0.14] text-[14px] font-medium transition-all"
            >
              View on GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
