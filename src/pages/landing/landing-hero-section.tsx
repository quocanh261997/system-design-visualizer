import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import heroArtwork from '@/assets/landing-images/system-design-hero-artwork.png'

interface LandingHeroSectionProps {
  onStartApp: () => void
}

export function LandingHeroSection({ onStartApp }: LandingHeroSectionProps) {
  return (
    <section className="relative h-[100vh] min-h-[720px] overflow-hidden bg-[#020202] md:min-h-[941px]">
      <motion.img
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        src={heroArtwork}
        alt=""
        aria-hidden="true"
        className="landing-hero-artwork absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: '42% 35%' }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_64%_45%,transparent_0%,transparent_42%,rgba(2,2,2,0.18)_70%,rgba(2,2,2,0.58)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,2,2,0.08)_0%,rgba(2,2,2,0)_42%,rgba(2,2,2,0)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[86px] bg-gradient-to-t from-[#020202] to-transparent" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.3 } }
        }}
        className="absolute inset-x-0 top-[56.1%] z-10 mx-auto w-full max-w-[1320px] px-8 xl:px-12 max-md:top-[38%] max-md:px-6"
      >
        <div className="max-w-[720px]">
        <motion.h1
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
          }}
          className="whitespace-nowrap text-[34px] font-normal leading-[0.98] tracking-[-0.024em] text-[#f3f0e8] min-[420px]:text-[48px] md:text-[92px] lg:text-[100px]"
        >
          See the system.
        </motion.h1>

        <motion.p
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
          }}
          className="mt-4 max-w-[430px] text-[27px] font-normal leading-[1.42] tracking-[-0.018em] text-[#b8b2a8] md:text-[31px]"
        >
          Turn architecture into diagrams people understand.
        </motion.p>

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
          }}
          className="mt-9 flex flex-wrap items-center gap-8 md:gap-[54px]"
        >
          <button
            onClick={onStartApp}
            className="group inline-flex h-[59px] min-w-[262px] items-center justify-center gap-6 rounded-md bg-[#ffb000] px-8 text-[20px] font-medium tracking-[-0.02em] text-[#050505] transition-colors hover:bg-[#ffc13d]"
          >
            Start visualizing
            <ArrowRight size={30} strokeWidth={1.6} className="transition-transform group-hover:translate-x-1" />
          </button>
          <a
            href="#examples"
            className="border-b border-[#f3f0e8]/80 pb-2 text-[21px] font-normal tracking-[-0.02em] text-[#d7d0c5] transition-colors hover:border-[#ffb000] hover:text-[#ffb000]"
          >
            View examples
          </a>
        </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
