import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { FeatureSectionData } from './landing-feature-data'
import { DesignShowcase } from './landing-showcase-design'
import { SchemaShowcase } from './landing-showcase-schema'
import { EstimateShowcase, AnalyzeShowcase, ExportShowcase } from './landing-showcase-tool-panels'

const showcaseMap: Record<string, () => React.JSX.Element> = {
  design: DesignShowcase,
  schema: SchemaShowcase,
  estimate: EstimateShowcase,
  analyze: AnalyzeShowcase,
  export: ExportShowcase,
}

interface LandingFeatureSectionProps {
  section: FeatureSectionData
  index: number
  onStartApp: () => void
}

export function LandingFeatureSection({ section, index, onStartApp }: LandingFeatureSectionProps) {
  const ShowcaseComponent = showcaseMap[section.showcaseKey]
  const isReversed = index % 2 === 1

  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[13px] font-mono text-[#6366f1]">{section.number}</span>
            <span className="text-[13px] text-[#555] font-medium">{section.label}</span>
            <ArrowRight size={12} className="text-[#555]" />
          </div>

          <h2 className="text-3xl md:text-[42px] font-bold tracking-[-0.03em] leading-[1.15] text-[#ededef] whitespace-pre-line">
            {section.heading}
          </h2>
          <p className="mt-4 text-[15px] md:text-[16px] text-[#7c7c82] max-w-xl leading-relaxed">
            {section.description}
          </p>
        </motion.div>

        <div
          className={`mt-12 grid md:grid-cols-[1fr_1fr] gap-10 md:gap-14 items-center ${
            isReversed ? 'md:[direction:rtl] md:[&>*]:[direction:ltr]' : ''
          }`}
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {ShowcaseComponent && <ShowcaseComponent />}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="space-y-1"
          >
            {section.subFeatures.map((sub) => (
              <button
                key={sub.number}
                onClick={onStartApp}
                className="w-full text-left group px-4 py-3 rounded-xl hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[12px] font-mono text-[#444]">{sub.number}</span>
                  <span className="text-[14px] font-medium text-[#a0a0a6] group-hover:text-[#ededef] transition-colors">
                    {sub.label}
                  </span>
                  <span className="ml-auto text-[11px] text-[#333] group-hover:text-[#555] transition-colors">+</span>
                </div>
                <p className="mt-1.5 pl-9 text-[12px] text-[#555] leading-relaxed">{sub.detail}</p>
              </button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
