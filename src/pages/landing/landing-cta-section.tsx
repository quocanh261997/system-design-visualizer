import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { LandingCtaDiagramWrapper } from './landing-cta-diagram'

interface LandingCtaSectionProps {
  onStartApp: () => void
}

export function LandingCtaSection({ onStartApp }: LandingCtaSectionProps) {
  return (
    <section className="relative flex flex-col items-center justify-start overflow-hidden pb-16 pt-10 md:pb-24">
      {/* Background Diagram */}
      <div className="relative z-0 flex w-full justify-center opacity-80 md:opacity-100 pointer-events-none">
        <LandingCtaDiagramWrapper />
        
        {/* Gradients to fade smoothly into the black background */}
        <div className="absolute inset-x-0 bottom-0 h-40 md:h-64 bg-gradient-to-t from-[#020202] via-[#020202]/90 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 md:h-48 bg-gradient-to-b from-[#020202] via-[#020202]/50 to-transparent" />

        {/* Stage Light Effect */}
        <div className="absolute bottom-10 left-0 right-0 z-0 h-px bg-gradient-to-r from-transparent via-[#ffb000]/50 to-transparent md:bottom-[80px]" />
        <div className="absolute bottom-10 left-1/2 z-0 h-[120px] w-[80%] -translate-x-1/2 translate-y-1/2 rounded-full bg-[#ffb000]/15 blur-[80px] pointer-events-none md:bottom-[80px]" />
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
        }}
        className="relative z-10 -mt-6 flex flex-col items-center px-6 text-center md:-mt-8"
      >
        <motion.h2 variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }} className="text-[42px] font-normal leading-[1.1] tracking-[-0.04em] text-[#f3f0e8] md:text-[56px] md:leading-[1.05]">
          Make architecture visible.
        </motion.h2>
        <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }} className="mt-5 text-[18px] leading-relaxed tracking-[-0.02em] text-[#aaa59b] md:text-[20px]">
          Start with one system. Leave with a map.
        </motion.p>
        <motion.button
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
          onClick={onStartApp}
          className="group mt-10 flex h-[56px] items-center justify-center gap-3 rounded-[6px] bg-[#ffb000] px-8 text-[17px] font-medium tracking-[-0.02em] text-[#050505] transition-colors hover:bg-[#ffc13d]"
        >
          Create a diagram
          <ArrowRight
            className="h-5 w-5 transition-transform group-hover:translate-x-1"
            strokeWidth={1.8}
          />
        </motion.button>

        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }} className="mt-20 flex items-center gap-2.5">
          <LogoMarkSmall />
          <span className="text-[14px] font-medium tracking-[-0.01em] text-[#aaa59b]">
            System Design Visualizer
          </span>
        </motion.div>
      </motion.div>
    </section>
  )
}

function LogoMarkSmall() {
  return (
    <svg
      aria-hidden="true"
      className="h-[22px] w-[22px] shrink-0 text-[#ffb000]"
      viewBox="0 0 36 36"
      fill="none"
    >
      <path
        d="M18 3.5 32 11.25v15.5L18 34.5 4 26.75v-15.5L18 3.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M18 18.95v15.1M4.7 11.65 18 18.95l13.3-7.3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}
