import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import architectureDiagram from '@/assets/landing-images/feature-architecture-diagram.png'
import apiDesignEditor from '@/assets/landing-images/feature-api-design-editor.png'
import estimationCalculator from '@/assets/landing-images/feature-estimation-calculator.png'
import schemaEditor from '@/assets/landing-images/feature-schema-editor.png'
import sequenceDiagrams from '@/assets/landing-images/feature-sequence-diagrams.png'

const FEATURES = [
  {
    number: '01',
    title: 'Architecture Diagram',
    description: 'Map services, dependencies, queues, databases, and failure paths.',
    cta: 'Explore the canvas',
    image: architectureDiagram,
  },
  {
    number: '02',
    title: 'Schema Editor / Visualization',
    description: 'Design tables, relationships, fields, indexes, and constraints visually.',
    cta: 'Explore schema tools',
    image: schemaEditor,
  },
  {
    number: '03',
    title: 'Estimation Calculator',
    description: 'Estimate traffic, storage, bandwidth, compute, and bottlenecks.',
    cta: 'Explore estimates',
    image: estimationCalculator,
  },
  {
    number: '04',
    title: 'API Design Editor',
    description: 'Design endpoints, payloads, errors, auth, and contracts in one place.',
    cta: 'Explore API design',
    image: apiDesignEditor,
  },
  {
    number: '05',
    title: 'Sequence Diagrams',
    description: 'Show request flows, retries, async events, and service handoffs over time.',
    cta: 'Explore sequences',
    image: sequenceDiagrams,
  },
]

const FEATURE_ROTATION_MS = 5600

interface LandingFeatureSectionProps {
  onStartApp: () => void
}

export function LandingFeatureSection({ onStartApp }: LandingFeatureSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeFeature = FEATURES[activeIndex]

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setActiveIndex((activeIndex + 1) % FEATURES.length)
    }, FEATURE_ROTATION_MS)

    return () => window.clearTimeout(timeoutId)
  }, [activeIndex])

  return (
    <section id="features" className="relative min-h-[941px] overflow-hidden bg-[#020202] text-[#f3f0e8]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_73%_45%,rgba(243,240,232,0.055),transparent_36%)]" />
      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_bottom,rgba(243,240,232,0.1)_1px,transparent_1px)] [background-size:100%_100%]" />
      <FrameMarks />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
        }}
        className="relative z-10 mx-auto grid min-h-[941px] w-full max-w-[1320px] grid-cols-1 gap-10 px-8 pt-[57px] xl:px-12 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-[52px]"
      >
        <motion.div
          variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0, transition: { duration: 0.8 } } }}
          className="flex self-start lg:h-[766px] flex-col"
        >
          <div className="font-mono text-[15px] font-medium uppercase leading-none tracking-[0.22em] text-[#ffb000]">
            Features
          </div>

          <h2 className="mt-[43px] text-[42px] font-normal leading-[1.14] tracking-[-0.06em] text-[#f3f0e8] md:text-[46px]">
            Choose the view.
            <br />
            See the system clearly.
          </h2>

          <div className="mt-[31px]">
            {FEATURES.map((feature, index) => (
              <button
                key={feature.number}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group w-full border-b border-[#f3f0e8]/10 text-left transition-colors duration-300 ${
                  activeIndex === index
                    ? 'rounded-[4px] border border-[#f3f0e8]/16 border-l-[#ffb000] bg-[#f3f0e8]/[0.018] py-[29px] pl-[28px] pr-7 shadow-[0_0_36px_rgba(243,240,232,0.045)]'
                    : 'px-[17px] py-[22px]'
                }`}
                aria-pressed={activeIndex === index}
              >
                <div className="grid grid-cols-[52px_1fr] gap-4">
                  <span
                    className={`text-[28px] font-normal leading-none tracking-[-0.04em] ${
                      activeIndex === index ? 'text-[#ffb000]' : 'text-[#9a9892]'
                    }`}
                  >
                    {feature.number}
                  </span>
                  <div>
                    <div
                      className={`text-[23px] font-normal leading-none tracking-[-0.035em] ${
                        activeIndex === index ? 'text-[#f3f0e8]' : 'text-[#8f8d87] group-hover:text-[#d8d4cc]'
                      }`}
                    >
                      {feature.title}
                    </div>
                    {activeIndex === index && (
                      <p className="mt-[21px] max-w-[300px] text-[18px] font-normal leading-[1.45] tracking-[-0.035em] text-[#aaa59b]">
                        {feature.description}
                      </p>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onStartApp}
            className="group mt-auto inline-flex w-fit items-center gap-4 border-b border-[#f3f0e8] pb-1 text-[20px] font-normal leading-none tracking-[-0.035em] text-[#f3f0e8] transition-colors hover:border-[#ffb000] hover:text-[#ffb000]"
          >
            {activeFeature.cta}
            <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
          </button>
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0, transition: { duration: 0.8 } } }}
          className="relative flex min-h-[784px] items-start pt-[27px]"
        >
          <div className="relative w-full overflow-hidden rounded-[7px] border border-[#f3f0e8]/20 bg-[#141414] shadow-[0_0_48px_rgba(0,0,0,0.45)]">
            {FEATURES.map((feature, index) => (
              <img
                key={feature.number}
                src={feature.image}
                alt=""
                className={`block w-full transition-opacity duration-500 ${
                  activeIndex === index ? 'opacity-100' : 'pointer-events-none absolute inset-0 opacity-0'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

function FrameMarks() {
  return (
    <>
      <div className="absolute right-[3%] top-0 h-full w-px bg-[#f3f0e8]/10" />
      <div className="absolute left-0 top-[97px] h-px w-full bg-[#f3f0e8]/10" />
      <div className="absolute bottom-[38px] left-0 h-px w-full bg-[#f3f0e8]/10" />
      {[
        ['left-4', 'top-5'],
        ['right-4', 'top-5'],
        ['left-4', 'bottom-5'],
        ['right-4', 'bottom-5'],
      ].map(([x, y]) => (
        <div key={`${x}-${y}`} className={`absolute ${x} ${y} h-4 w-4`}>
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#f3f0e8]/40" />
          <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[#f3f0e8]/40" />
        </div>
      ))}
    </>
  )
}
