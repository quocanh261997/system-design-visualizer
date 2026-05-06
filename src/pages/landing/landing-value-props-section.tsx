import {
  siAnthropic,
  siCloudflare,
  siDatadog,
  siDocker,
  siFigma,
  siGithub,
  siLinear,
  siNotion,
  siStripe,
  siSupabase,
  siVercel,
  type SimpleIcon,
} from 'simple-icons'
import { motion } from 'framer-motion'

const LOGO_ROWS: Array<Array<{ name: string; icon?: SimpleIcon; customPath?: string; viewBox?: string }>> = [
  [
    { name: 'stripe', icon: siStripe },
    { name: 'Vercel', icon: siVercel },
    { name: 'Linear', icon: siLinear },
    { name: 'GitHub', icon: siGithub },
    { name: 'Figma', icon: siFigma },
    { name: 'Notion', icon: siNotion },
  ],
  [
    { name: 'supabase', icon: siSupabase },
    { name: 'DATADOG', icon: siDatadog },
    { name: 'CLOUDFLARE', icon: siCloudflare },
    { name: 'docker', icon: siDocker },
    {
      name: 'OpenAI',
      viewBox: '0 0 16 16',
      customPath:
        'M14.949 6.547a3.94 3.94 0 0 0-.348-3.273 4.11 4.11 0 0 0-4.4-1.934A4.1 4.1 0 0 0 8.423.2 4.15 4.15 0 0 0 6.305.086a4.1 4.1 0 0 0-1.891.948 4.04 4.04 0 0 0-1.158 1.753 4.1 4.1 0 0 0-1.563.679A4 4 0 0 0 .554 4.72a3.99 3.99 0 0 0 .502 4.731 3.94 3.94 0 0 0 .346 3.274 4.11 4.11 0 0 0 4.402 1.933c.382.425.852.764 1.377.995.526.231 1.095.35 1.67.346 1.78.002 3.358-1.132 3.901-2.804a4.1 4.1 0 0 0 1.563-.68 4 4 0 0 0 1.14-1.253 3.99 3.99 0 0 0-.506-4.716m-6.097 8.406a3.05 3.05 0 0 1-1.945-.694l.096-.054 3.23-1.838a.53.53 0 0 0 .265-.455v-4.49l1.366.778q.02.011.025.035v3.722c-.003 1.653-1.361 2.992-3.037 2.996m-6.53-2.75a2.95 2.95 0 0 1-.36-2.01l.095.057L5.29 12.09a.53.53 0 0 0 .527 0l3.949-2.246v1.555a.05.05 0 0 1-.022.041L6.473 13.3c-1.454.826-3.311.335-4.15-1.098m-.85-6.94A3.02 3.02 0 0 1 3.07 3.949v3.785a.51.51 0 0 0 .262.451l3.93 2.237-1.366.779a.05.05 0 0 1-.048 0L2.585 9.342a2.98 2.98 0 0 1-1.113-4.094zm11.216 2.571L8.747 5.576l1.362-.776a.05.05 0 0 1 .048 0l3.265 1.86a3 3 0 0 1 1.173 1.207 2.96 2.96 0 0 1-.27 3.2 3.05 3.05 0 0 1-1.36.997V8.279a.52.52 0 0 0-.276-.445m1.36-2.015-.097-.057-3.226-1.855a.53.53 0 0 0-.53 0L6.249 6.153V4.598a.04.04 0 0 1 .019-.04L9.533 2.7a3.07 3.07 0 0 1 3.257.139c.474.325.843.778 1.066 1.303.223.526.289 1.103.191 1.664zM5.503 8.575 4.139 7.8a.05.05 0 0 1-.026-.037V4.049c0-.57.166-1.127.476-1.607s.752-.864 1.275-1.105a3.08 3.08 0 0 1 3.234.41l-.096.054-3.23 1.838a.53.53 0 0 0-.265.455zm.742-1.577 1.758-1 1.762 1v2l-1.755 1-1.762-1z',
    },
    { name: 'ANTHROPIC', icon: siAnthropic },
  ],
]

const USE_CASES = [
  'Architecture reviews',
  'Schema planning',
  'API design',
  'Incident walkthroughs',
]

export function LandingValuePropsSection() {
  return (
    <section id="use-cases" className="relative min-h-[941px] overflow-hidden bg-[#020202] text-[#f3f0e8]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.035),transparent_38%)]" />
      <div className="absolute inset-0 opacity-[0.34] [background-image:linear-gradient(to_right,transparent_0,transparent_calc(50%-1px),rgba(243,240,232,0.14)_50%,transparent_calc(50%+1px)),linear-gradient(to_bottom,rgba(243,240,232,0.11)_0,rgba(243,240,232,0.11)_1px,transparent_1px,transparent_calc(100%-1px),rgba(243,240,232,0.11)_100%)]" />

      <FrameLines />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
        }}
        className="relative z-10 mx-auto flex min-h-[941px] max-w-[1320px] flex-col items-center px-8 pt-[136px] xl:px-12"
      >
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
          className="relative mb-5 px-9 py-3 text-center"
        >
          <Corner className="left-0 top-0 rotate-180" />
          <Corner className="right-0 top-0 -rotate-90" />
          <Corner className="bottom-0 left-0 rotate-90" />
          <Corner className="bottom-0 right-0" />
          <div className="font-mono text-[16px] font-normal uppercase leading-none tracking-[0.34em] text-[#ffb000]">
            Trusted in technical reviews
          </div>
        </motion.div>

        <motion.h2
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
          className="max-w-[850px] text-center text-[64px] font-normal leading-[1.08] tracking-[-0.035em] text-[#f3f0e8]"
        >
          Built for teams
          <br />
          explaining complex systems.
        </motion.h2>

        <motion.p
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
          className="mt-6 text-center text-[25px] font-normal leading-none tracking-[-0.03em] text-[#b8b2a8]"
        >
          Architecture reviews, design docs, API maps, schema reviews, incident walkthroughs.
        </motion.p>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
          className="-mx-10 mt-[63px] w-[calc(100%+80px)] border-y border-[#f3f0e8]/10 bg-[#f3f0e8]/[0.025] shadow-[0_0_42px_rgba(243,240,232,0.06)] backdrop-blur-sm"
        >
          {LOGO_ROWS.map((row, rowIndex) => (
            <LogoMarqueeRow key={rowIndex} row={row} rowIndex={rowIndex} />
          ))}
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
          className="mt-[69px] flex items-center justify-center gap-[60px] text-[23px] font-normal tracking-[-0.03em] text-[#f3f0e8]"
        >
          {USE_CASES.map((useCase, index) => (
            <div key={useCase} className="flex items-center gap-[60px]">
              <span>{useCase}</span>
              {index < USE_CASES.length - 1 && <span className="h-[30px] w-px bg-[#ffb000]" />}
            </div>
          ))}
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
          className="mt-[48px] flex w-full items-center justify-center gap-6"
        >
          <div className="h-px w-[330px] bg-gradient-to-r from-transparent to-[#f3f0e8]/16" />
          <div className="relative grid h-[60px] w-[60px] place-items-center">
            <Corner className="left-0 top-0 rotate-180 text-[#f3f0e8]/50" />
            <Corner className="right-0 top-0 -rotate-90 text-[#f3f0e8]/50" />
            <Corner className="bottom-0 left-0 rotate-90 text-[#f3f0e8]/50" />
            <Corner className="bottom-0 right-0 text-[#f3f0e8]/50" />
            <CubeMark />
          </div>
          <div className="h-px w-[330px] bg-gradient-to-l from-transparent to-[#f3f0e8]/16" />
        </motion.div>
      </motion.div>
    </section>
  )
}

function LogoMarqueeRow({ row, rowIndex }: { row: (typeof LOGO_ROWS)[number]; rowIndex: number }) {
  return (
    <div className="overflow-hidden border-[#f3f0e8]/10 px-14 first:border-b">
      <div className={`sdv-logo-marquee ${rowIndex === 1 ? 'sdv-logo-marquee-slow' : ''}`}>
        {[0, 1].map((copyIndex) => (
          <div
            key={copyIndex}
            aria-hidden={copyIndex === 1}
            className="grid h-[91px] w-1/2 shrink-0 grid-cols-6 items-center"
          >
            {row.map((brand, index) => (
              <div
                key={`${brand.name}-${copyIndex}`}
                className="flex h-full items-center justify-center border-r border-[#f3f0e8]/10 text-[#d4d0c8]/70"
              >
                <BrandLogo brand={brand} muted={(index + rowIndex) % 2 === 1} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function BrandLogo({ brand, muted }: { brand: (typeof LOGO_ROWS)[number][number]; muted?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${muted ? 'opacity-75' : ''}`}>
      <svg
        aria-hidden="true"
        className="h-8 w-8 shrink-0"
        viewBox={brand.viewBox ?? '0 0 24 24'}
        fill="currentColor"
      >
        <path d={brand.icon?.path ?? brand.customPath} />
      </svg>
      <span className="text-[26px] font-semibold leading-none tracking-[-0.05em]">{brand.name}</span>
    </div>
  )
}

function FrameLines() {
  return (
    <>
      <div className="absolute left-[7.55%] top-0 h-full w-px bg-[#f3f0e8]/12" />
      <div className="absolute right-[7.9%] top-0 h-full w-px bg-[#f3f0e8]/12" />
      <div className="absolute left-0 top-[10.4%] h-px w-full bg-[#f3f0e8]/12" />
      <div className="absolute left-0 top-[86%] h-px w-full bg-[#f3f0e8]/12" />
      {[
        ['left-[7.55%]', 'top-[10.4%]'],
        ['right-[7.9%]', 'top-[10.4%]'],
        ['left-[7.55%]', 'top-[86%]'],
        ['right-[7.9%]', 'top-[86%]'],
      ].map(([x, y]) => (
        <div key={`${x}-${y}`} className={`absolute ${x} ${y} h-5 w-5 -translate-x-1/2 -translate-y-1/2`}>
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#f3f0e8]/55" />
          <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[#f3f0e8]/55" />
        </div>
      ))}
      <div className="absolute left-[7.35%] top-[29.3%] flex flex-col gap-2">
        <span className="h-0.5 w-2 bg-[#ffb000]" />
        <span className="h-0.5 w-2 bg-[#ffb000]" />
        <span className="h-0.5 w-2 bg-[#ffb000]" />
      </div>
      <div className="absolute right-[7.7%] top-[29.3%] flex flex-col gap-2">
        <span className="h-0.5 w-2 bg-[#ffb000]" />
        <span className="h-0.5 w-2 bg-[#ffb000]" />
        <span className="h-0.5 w-2 bg-[#ffb000]" />
      </div>
      <button
        type="button"
        aria-label="Previous use cases"
        className="absolute left-[4%] top-[57%] text-[36px] font-thin leading-none text-[#ffb000]"
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Next use cases"
        className="absolute right-[4%] top-[57%] text-[36px] font-thin leading-none text-[#ffb000]"
      >
        ›
      </button>
    </>
  )
}

function Corner({ className = '' }: { className?: string }) {
  return (
    <svg className={`absolute h-3.5 w-3.5 text-[#ffb000] ${className}`} viewBox="0 0 14 14" fill="none">
      <path d="M1 13V1H13" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function CubeMark() {
  return (
    <svg aria-hidden="true" className="h-8 w-8 text-[#ffb000]" viewBox="0 0 36 36" fill="none">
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
