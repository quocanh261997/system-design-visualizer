import { ArrowRight, Calendar, Check, Star } from 'lucide-react'
import { motion } from 'framer-motion'
interface LandingPricingSectionProps {
  onStartApp: () => void
}

export function LandingPricingSection({ onStartApp }: LandingPricingSectionProps) {
  return (
    <section id="pricing" className="relative overflow-hidden bg-[#020202] py-[72px] text-[#f3f0e8] md:py-[100px]">
      <PricingFrame />

      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-8 xl:px-12 max-[900px]:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
          }}
          className="grid items-stretch gap-[13px] max-[900px]:gap-5 md:grid-cols-[1.15fr_1fr_0.85fr]"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}>
            <AccessCard />
          </motion.div>
          <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}>
            <EarlyAccessCard onStartApp={onStartApp} />
          </motion.div>
          <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }} className="self-end">
            <TeamPlansCard />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function AccessCard() {
  return (
    <div className="flex h-full flex-col justify-between py-6 pr-6 md:py-10">
      <div>
        <div className="font-mono text-[14px] font-medium uppercase leading-none tracking-[0.22em] text-[#ffb000]">
          Access
        </div>
        <h2 className="mt-7 text-[42px] font-normal leading-[1.02] tracking-[-0.04em] text-[#f3f0e8] md:text-[52px]">
          Free while
          <br />
          we build.
        </h2>
        <p className="mt-5 max-w-[320px] text-[16px] leading-[1.52] tracking-[-0.02em] text-[#aaa59b]">
          Create diagrams, export your work, and share feedback while System Design Visualizer is in early release.
        </p>
      </div>

      <div className="mt-10 flex items-center gap-4">
        <LogoMark />
        <span className="text-[16px] font-medium leading-[1.2] tracking-[-0.02em] text-[#f3f0e8]">
          System Design Visualizer
        </span>
      </div>
    </div>
  )
}

function EarlyAccessCard({ onStartApp }: { onStartApp: () => void }) {
  const features = [
    'Unlimited diagrams',
    'Export & share',
    'Private local projects',
    'Feedback shapes roadmap',
  ]

  return (
    <div className="relative flex h-full flex-col rounded-[8px] border border-[#ffb000] bg-[#050505] p-10 max-[900px]:p-7">
      <div className="mb-6 inline-flex w-fit items-center gap-1.5 rounded-[4px] bg-[#ffb000] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-[#050505]">
        <Star className="h-3 w-3" strokeWidth={2.5} fill="currentColor" />
        Recommended
      </div>

      <div>
        <div className="text-[28px] font-normal leading-[1.12] tracking-[-0.035em] text-[#f3f0e8] md:text-[32px]">
          Early Access
        </div>
        <h3 className="mt-1 text-[42px] font-normal leading-[1.02] tracking-[-0.04em] text-[#f3f0e8] md:text-[52px]">
          Free for now
        </h3>
        <p className="mt-4 max-w-[340px] text-[15px] leading-[1.52] tracking-[-0.02em] text-[#aaa59b]">
          No card required. Use the full visualizer while the product takes shape.
        </p>
      </div>

      <div className="mt-8 border-t border-[#f3f0e8]/10">
        {features.map((feature) => (
          <div key={feature} className="flex items-center gap-3 border-b border-[#f3f0e8]/10 py-4">
            <Check className="h-[18px] w-[18px] shrink-0 text-[#ffb000]" strokeWidth={2} />
            <span className="text-[15px] tracking-[-0.02em] text-[#aaa59b]">{feature}</span>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-8">
        <button
          onClick={onStartApp}
          className="group flex h-[52px] w-full items-center justify-center gap-2 rounded-[6px] bg-[#ffb000] text-[16px] font-medium tracking-[-0.02em] text-[#050505] transition-colors hover:bg-[#ffc13d]"
        >
          Start free
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" strokeWidth={1.8} />
        </button>
        <div className="mt-5 text-center font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#ffb000]">
          Available now
        </div>
      </div>
    </div>
  )
}

function TeamPlansCard() {
  return (
    <div className="flex flex-col rounded-[8px] border border-[#f3f0e8]/15 bg-[#050505] p-10 max-[900px]:p-7">
      <div>
        <Calendar className="h-7 w-7 text-[#aaa59b]" strokeWidth={1.3} />
        <h3 className="mt-6 text-[24px] font-normal leading-[1.12] tracking-[-0.035em] text-[#f3f0e8] md:text-[28px]">
          Team plans later
        </h3>
        <p className="mt-3 max-w-[280px] text-[15px] leading-[1.52] tracking-[-0.02em] text-[#aaa59b]">
          Collaboration and shared workspaces will come after the core canvas is ready.
        </p>
      </div>

      <div className="mt-10">
        <div className="mb-8 h-px w-full bg-[#f3f0e8]/10" />
        <button className="group flex w-full items-center justify-between rounded-[6px] border border-[#f3f0e8]/15 px-5 py-3.5 text-[14px] font-medium tracking-[-0.02em] text-[#f3f0e8] transition-colors hover:border-[#f3f0e8]/30">
          Follow progress
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.6} />
        </button>
      </div>
    </div>
  )
}

function PricingFrame() {
  return (
    <>
      <div className="absolute left-[16px] top-0 h-full w-px bg-[#f3f0e8]/10" />
      <div className="absolute right-[16px] top-0 h-full w-px bg-[#f3f0e8]/10" />
      <div className="absolute left-0 top-[16px] h-px w-full bg-[#f3f0e8]/10" />
      <div className="absolute bottom-[16px] left-0 h-px w-full bg-[#f3f0e8]/10" />
      {[
        ['left-3', 'top-3'],
        ['right-3', 'top-3'],
        ['left-3', 'bottom-3'],
        ['right-3', 'bottom-3'],
      ].map(([x, y]) => (
        <div key={`${x}-${y}`} className={`absolute ${x} ${y} h-4 w-4`}>
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#f3f0e8]/45" />
          <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[#f3f0e8]/45" />
        </div>
      ))}
    </>
  )
}

function LogoMark() {
  return (
    <svg
      aria-hidden="true"
      className="h-10 w-10 shrink-0 text-[#ffb000]"
      viewBox="0 0 36 36"
      fill="none"
    >
      <path
        d="M18 3.5 32 11.25v15.5L18 34.5 4 26.75v-15.5L18 3.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M18 18.95v15.1M4.7 11.65 18 18.95l13.3-7.3"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  )
}
