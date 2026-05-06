import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Box,
  ChevronDown,
  CornerDownLeft,
  Database,
  FileCode2,
  FileImage,
  FileJson,
  FileText,
  FunctionSquare,
  Globe,
  Grid3X3,
  Hexagon,
  Link2,
  Minus,
  MousePointer2,
  Network,
  Plus,
  RectangleHorizontal,
  Search,
  Server,
  Settings2,
  TriangleAlert,
  Type,
  X,
} from 'lucide-react'

const WORKFLOW_STEPS = [
  { number: '01', label: 'Choose', caption: 'Pick from system primitives.', column: '255fr', panel: 'choose' },
  { number: '02', label: 'Place', caption: 'Arrange around your constraints.', column: '356fr', panel: 'place' },
  { number: '03', label: 'Connect', caption: 'Draw sync, async, and streaming paths.', column: '358fr', panel: 'connect' },
  { number: '04', label: 'Configure', caption: 'Tune services and tradeoffs.', column: '296fr', panel: 'configure' },
  { number: '05', label: 'Review', caption: 'Review, simulate, export.', column: '272fr', panel: 'review' },
] as const

interface LandingWorkflowSectionProps {
  onStartApp: () => void
}

/** Total of WORKFLOW_STEPS column fr units. Used as the natural design width. */
const DESIGN_TOTAL = 1537
/** Natural panel content height (above caption). */
const DESIGN_PANEL_H = 421
/** Native gap between cards at scale=1. */
const DESIGN_GAP = 13
/** Fixed caption strip height — does not scale. */
const CAPTION_H = 68
/** Don't shrink past this — keeps tiny screens legible-ish (scrolls horizontally below). */
const MIN_SCALE = 0.42

/**
 * Hook: returns scale factor based on container width vs design width.
 *
 * Layout math (5 columns + 4 gaps):
 *   containerW = sum(card_i) + 4 * gap
 *   gap        = DESIGN_GAP * scale
 *   card_i     = (col_i fr / DESIGN_TOTAL) * sum(card_i)
 *   sum(card)  = containerW - 4 * DESIGN_GAP * scale
 *
 * For card_i to equal (col_i / DESIGN_TOTAL) * DESIGN_TOTAL * scale,
 * we need sum(card) = DESIGN_TOTAL * scale, hence:
 *   scale = (containerW - 4 * DESIGN_GAP * scale) / DESIGN_TOTAL
 *   scale = containerW / (DESIGN_TOTAL + 4 * DESIGN_GAP)
 *
 * That makes each card's px width exactly (col_i fr) * scale, so a panel
 * rendered at design width = col_i fr scales perfectly to card width.
 */
function useGridScale() {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const update = () => {
      const denom = DESIGN_TOTAL + 4 * DESIGN_GAP
      const ratio = Math.max(MIN_SCALE, Math.min(1, node.clientWidth / denom))
      setScale(ratio)
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(node)
    return () => ro.disconnect()
  }, [])

  return { ref, scale }
}

export function LandingWorkflowSection({ onStartApp }: LandingWorkflowSectionProps) {
  const { ref: gridRef, scale } = useGridScale()
  const panelH = Math.round(DESIGN_PANEL_H * scale)
  const cardH = panelH + CAPTION_H
  const gap = Math.round(DESIGN_GAP * scale)

  return (
    <section id="workflow" className="relative min-h-[941px] overflow-hidden bg-[#020202] text-[#f3f0e8]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(243,240,232,0.035),transparent_42%)]" />
      <WorkflowFrame />

      <div className="relative z-10 mx-auto min-h-[941px] w-full max-w-[1320px] px-8 pt-[52px] xl:px-12 max-[900px]:px-7">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
          }}
          className="flex w-full items-start justify-between gap-10 max-[900px]:block"
        >
          <div>
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }} className="font-mono text-[14px] font-medium uppercase leading-none tracking-[0.22em] text-[#ffb000]">
              Workflow
            </motion.div>
            <motion.h2 variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }} className="mt-[28px] text-[51px] font-normal leading-none tracking-[-0.055em] text-[#f3f0e8] max-[900px]:text-[42px]">
              Build the map your system needs.
            </motion.h2>
            <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }} className="mt-[14px] max-w-[660px] text-[20px] font-normal leading-[1.34] tracking-[-0.035em] text-[#aaa59b] max-[900px]:text-[18px]">
              Start from a blank canvas or template. Add components, connect flows,
              <br className="max-[700px]:hidden" />
              tune constraints, and review the design.
            </motion.p>
          </div>

          <motion.button
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
            type="button"
            onClick={onStartApp}
            className="group mt-[49px] inline-flex items-center gap-3 border-b border-[#f3f0e8] pb-1 text-[17px] leading-none tracking-[-0.03em] text-[#f3f0e8] transition-colors hover:border-[#ffb000] hover:text-[#ffb000] max-[900px]:mt-7"
          >
            See workflow
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" strokeWidth={1.45} />
          </motion.button>
        </motion.div>

        <div ref={gridRef} className="relative mt-[38px] w-full">
          {/* Top progress rail */}
          <div className="absolute left-[6px] right-[8px] top-[55px] h-px bg-[#ffb000]" />
          <ArrowRight className="absolute right-0 top-[44px] h-6 w-6 text-[#ffb000]" strokeWidth={1.55} />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
            }}
            className="grid w-full items-start"
            style={{
              gridTemplateColumns: WORKFLOW_STEPS.map((s) => s.column).join(' '),
              gap: `${gap}px`,
            }}
          >
            {WORKFLOW_STEPS.map((step) => (
              <motion.div key={step.number} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } } }} className="min-w-0">
                <div className="relative h-[70px]">
                  <span className="absolute left-0 top-0 font-mono text-[22px] font-medium leading-none tracking-[-0.02em] text-[#ffb000]">
                    {step.number}
                  </span>
                  <span className="absolute left-0 top-[29px] text-[19px] font-normal leading-none tracking-[-0.03em] text-[#f3f0e8]">
                    {step.label}
                  </span>
                  <span className="absolute left-0 top-[50px] h-3 w-3 -translate-x-1/2 rounded-full bg-[#ffb000]" />
                </div>

                <WorkflowCard caption={step.caption} cardH={cardH} panelH={panelH} scale={scale}>
                  <WorkflowPanel type={step.panel} />
                </WorkflowCard>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="mt-[43px] flex items-center justify-center gap-6">
          <div className="h-px flex-1 bg-[#f3f0e8]/13" />
          <div className="flex shrink-0 items-center gap-4 whitespace-nowrap text-[22px] font-normal tracking-[-0.035em] text-[#9f9b94]">
            <CubeMark />
            <span>System Design Visualizer</span>
          </div>
          <div className="h-px flex-1 bg-[#f3f0e8]/13" />
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── card shell ───────────────────────── */

function WorkflowCard({
  children,
  caption,
  cardH,
  panelH,
  scale,
}: {
  children: React.ReactNode
  caption: string
  cardH: number
  panelH: number
  scale: number
}) {
  return (
    <div
      className="relative overflow-hidden rounded-[5px] border border-[#f3f0e8]/22 bg-[#101010] shadow-[0_0_30px_rgba(0,0,0,0.28)]"
      style={{ height: cardH }}
    >
      {/* Scaled diagram area: render at design size, then scale down to fit. */}
      <div className="absolute inset-x-0 top-0 overflow-hidden" style={{ height: panelH }}>
        <div
          className="origin-top-left"
          style={{
            width: `${100 / scale}%`,
            height: DESIGN_PANEL_H,
            transform: `scale(${scale})`,
          }}
        >
          {children}
        </div>
      </div>
      <div
        className="absolute inset-x-0 bottom-0 flex items-center border-t border-[#f3f0e8]/18 bg-[#101010] px-[18px] text-[15px] font-normal tracking-[-0.035em] text-[#d8d3ca]"
        style={{ height: CAPTION_H }}
      >
        <span className="truncate">{caption}</span>
      </div>
    </div>
  )
}

function WorkflowPanel({ type }: { type: (typeof WORKFLOW_STEPS)[number]['panel'] }) {
  if (type === 'choose') return <ChoosePanel />
  if (type === 'place') return <PlacePanel />
  if (type === 'connect') return <ConnectPanel />
  if (type === 'configure') return <ConfigurePanel />
  return <ReviewPanel />
}

/* ─────────────────────── 01 Choose ─────────────────────── */

function ChoosePanel() {
  return (
    <div className="h-full p-4 text-[#d8d3ca]">
      <div className="rounded-[5px] border border-[#f3f0e8]/16 bg-[#0d0d0d]">
        <div className="flex items-center justify-between border-b border-[#f3f0e8]/10 px-3.5 py-3.5 text-[14px]">
          Components <Grid3X3 className="h-4 w-4 text-[#aaa59b]" strokeWidth={1.5} />
        </div>
        <div className="m-3.5 flex h-9 items-center gap-1.5 overflow-hidden rounded-[4px] border border-[#f3f0e8]/14 px-2.5 text-[11.5px] text-[#aaa59b]">
          <Search className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
          <span className="truncate">Search components</span>
          <span className="ml-auto shrink-0 pl-1 font-mono text-[10.5px]">⌘ K</span>
        </div>
        <AccordionLabel label="Compute" open />
        <div className="grid grid-cols-2 gap-2.5 px-3.5 pb-3.5">
          <Primitive active icon={Network} label="API Gateway" />
          <Primitive icon={Box} label="Service" />
          <Primitive icon={FunctionSquare} label="Function" />
          <Primitive icon={Settings2} label="Worker" />
        </div>
        {['Database', 'Cache', 'Queue', 'Storage'].map((label) => (
          <AccordionLabel key={label} label={label} />
        ))}
      </div>
    </div>
  )
}

function Primitive({ active, icon: Icon, label }: { active?: boolean; icon: typeof Box; label: string }) {
  return (
    <div
      className={`flex h-[72px] flex-col items-center justify-center gap-1.5 rounded-[5px] border text-[11.5px] tracking-[-0.01em] ${
        active ? 'border-[#ffb000] bg-[#ffb000]/[0.06] text-[#f3f0e8]' : 'border-[#f3f0e8]/14 text-[#d8d3ca]'
      }`}
    >
      <Icon className={active ? 'h-6 w-6 text-[#ffb000]' : 'h-6 w-6 text-[#d8d3ca]'} strokeWidth={1.35} />
      <span className="truncate">{label}</span>
    </div>
  )
}

function AccordionLabel({ label, open }: { label: string; open?: boolean }) {
  return (
    <div className="mx-3.5 flex h-9 items-center gap-2 border-t border-[#f3f0e8]/10 text-[12px] text-[#d8d3ca]">
      <ChevronDown className={`h-3.5 w-3.5 text-[#aaa59b] ${open ? '' : '-rotate-90'}`} strokeWidth={1.4} /> {label}
    </div>
  )
}

/* ─────────────────────── canvas helpers ─────────────────────── */

/**
 * Each canvas panel renders inside its own absolutely-positioned design
 * viewport. Nodes and SVG connectors share the same pixel coordinate
 * system so arrows always land on node edges, regardless of how the
 * outer panel is later transform-scaled to fit the column.
 *
 * Width values are intentionally *per panel* — the place/connect cards
 * are wider in the design grid (356/358fr) than the configure/review
 * cards (296/272fr). We pick the wider value here to give canvases
 * breathing room; the transform-scale wrapper handles fitting.
 */
const CANVAS_VB = { w: 358, h: 421 }

function GridCanvas({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-full overflow-hidden bg-[#090909]">
      <div className="absolute inset-0 opacity-[0.42] [background-image:linear-gradient(rgba(243,240,232,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(243,240,232,0.055)_1px,transparent_1px)] [background-size:16px_16px]" />
      <div className="absolute inset-3 rounded-[5px] border border-[#f3f0e8]/12" />
      {/* Inner design-coord viewport; everything inside uses absolute px. */}
      <div className="absolute inset-0" style={{ width: CANVAS_VB.w, height: CANVAS_VB.h }}>
        {children}
      </div>
    </div>
  )
}

interface NodeProps {
  /** center-x, center-y in design pixels */
  x: number
  y: number
  w?: number
  h?: number
  icon?: typeof Box
  label?: string
  active?: boolean
  ghost?: boolean
  cursor?: boolean
  handles?: boolean
  compact?: boolean
}

function Node({ x, y, w = 122, h = 50, icon: Icon, label, active, ghost, cursor, handles, compact }: NodeProps) {
  return (
    <div
      className={`absolute flex items-center justify-center rounded-[6px] border tracking-[-0.02em] ${
        compact ? 'gap-1.5 px-2 text-[10.5px]' : 'gap-2 text-[12px]'
      } ${
        active
          ? 'border-[#ffb000] bg-[#101010] text-[#f3f0e8] shadow-[0_0_0_1px_rgba(255,176,0,0.45)]'
          : ghost
            ? 'border-dashed border-[#f3f0e8]/32 bg-[#0d0d0d]/70 text-[#aaa59b]'
            : 'border-[#f3f0e8]/22 bg-[#0f0f0f] text-[#d8d3ca]'
      }`}
      style={{ left: x - w / 2, top: y - h / 2, width: w, height: h }}
    >
      {Icon && (
        <Icon
          className={`${compact ? 'h-3 w-3 shrink-0' : 'h-4 w-4 shrink-0'} ${active ? 'text-[#ffb000]' : 'text-[#d8d3ca]'}`}
          strokeWidth={1.4}
        />
      )}
      {label && <span className="whitespace-nowrap">{label}</span>}
      {handles && <Handles />}
      {cursor && <CursorMark />}
    </div>
  )
}

function Handles() {
  return (
    <>
      {[
        ['left-[-4px]', 'top-1/2 -translate-y-1/2'],
        ['right-[-4px]', 'top-1/2 -translate-y-1/2'],
        ['left-1/2 -translate-x-1/2', 'top-[-4px]'],
        ['left-1/2 -translate-x-1/2', 'bottom-[-4px]'],
      ].map(([cx, cy]) => (
        <span key={`${cx}-${cy}`} className={`absolute ${cx} ${cy} h-2 w-2 rounded-full bg-[#ffb000]`} />
      ))}
    </>
  )
}

function CursorMark() {
  return (
    <svg
      aria-hidden="true"
      className="absolute -bottom-3 right-3 h-5 w-5 text-[#f3f0e8]"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M5 3v15l4-3 2.6 5.2 2.4-1.2L11.4 13H17L5 3Z" stroke="#020202" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  )
}

/** Stacked-cylinder node used for databases (icon top, label below). */
function DatabaseNode({ x, y, label }: { x: number; y: number; label: string }) {
  const w = 90
  const h = 80
  return (
    <div
      className="absolute flex flex-col items-center justify-between rounded-[6px] border border-[#f3f0e8]/22 bg-[#0f0f0f] py-2 text-[11.5px] text-[#d8d3ca]"
      style={{ left: x - w / 2, top: y - h / 2, width: w, height: h }}
    >
      <Database className="h-6 w-6 text-[#d8d3ca]" strokeWidth={1.35} />
      <span>{label}</span>
    </div>
  )
}

/* ─────────────────────── 02 Place ─────────────────────── */

/**
 * Place panel topology (design coords, 358×421):
 *
 *           Web App (179,46)
 *               |
 *               v
 *        +--------------+         +-----+
 *        | API Gateway  | ------->| ghost
 *        |  (179,126)   |         |
 *        +------+-------+         +-----+
 *               |
 *               v
 *         Order Service (179,210)
 *
 *   PostgreSQL (60,310)         Redis (296,310)
 *
 *   API Gateway -> PostgreSQL  (left elbow)
 *   Order Service -> Redis     (right elbow)
 *   PostgreSQL <-- Redis       (horizontal at y=350)
 */
function PlacePanel() {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { pathLength: 1, opacity: 1, transition: { duration: 1.5, ease: 'easeInOut', delay: 0.5 } },
  }

  return (
    <GridCanvas>
      <motion.svg
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="pointer-events-none absolute inset-0"
        width={CANVAS_VB.w}
        height={CANVAS_VB.h}
        viewBox={`0 0 ${CANVAS_VB.w} ${CANVAS_VB.h}`}
        aria-hidden="true"
      >
        <defs>
          <marker id="arrowGrey" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#7a766f" />
          </marker>
        </defs>
        <g
          fill="none"
          stroke="#7a766f"
          strokeWidth={1.1}
          strokeDasharray="4 4"
          markerEnd="url(#arrowGrey)"
        >
          {/* Web App → API Gateway */}
          <motion.path variants={pathVariants} d="M179 61 V80" />
          {/* API Gateway → Order Service */}
          <motion.path variants={pathVariants} d="M179 150 V179" />
          {/* API Gateway → ghost */}
          <motion.path variants={pathVariants} d="M249 116 H266" />
          {/* API Gateway → PostgreSQL */}
          <motion.path variants={pathVariants} d="M109 116 H78 V264" />
          {/* Order Service → Redis */}
          <motion.path variants={pathVariants} d="M240 206 H280 V264" />
          {/* Redis → PostgreSQL */}
          <motion.path variants={pathVariants} d="M235 306 H125" />
        </g>
      </motion.svg>

      <Node x={179} y={36} icon={Globe} label="Web App" />
      <Node x={179} y={116} icon={Network} label="API Gateway" w={132} h={60} active handles cursor />
      <Node x={296} y={116} icon={Box} ghost w={56} h={56} />
      <Node x={179} y={206} icon={Box} label="Order Service" />
      <DatabaseNode x={78} y={306} label="PostgreSQL" />
      <DatabaseNode x={280} y={306} label="Redis" />

      <PlaceToolbar />
    </GridCanvas>
  )
}

type ToolbarIcon = React.ComponentType<{ className?: string; strokeWidth?: number }>

function PlaceToolbar() {
  const items: Array<[ToolbarIcon, boolean]> = [
    [MousePointer2, true],
    [RectangleHorizontal, false],
    [Type, false],
    [TalkIcon, false],
    [Hexagon, false],
  ]
  return (
    <div className="absolute bottom-5 left-1/2 flex h-12 -translate-x-1/2 overflow-hidden rounded-[6px] border border-[#f3f0e8]/16 bg-[#111]">
      {items.map(([Icon, active], i) => (
        <div
          key={i}
          className={`flex w-12 items-center justify-center border-r border-[#f3f0e8]/10 last:border-r-0 ${
            active ? 'bg-[#ffb000]/[0.06]' : ''
          }`}
        >
          <Icon className={active ? 'h-[18px] w-[18px] text-[#ffb000]' : 'h-[18px] w-[18px] text-[#aaa59b]'} strokeWidth={1.4} />
        </div>
      ))}
    </div>
  )
}

/** Speech-bubble icon (lucide doesn't expose one matching the asset). */
function TalkIcon({ className, strokeWidth = 1.4 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h13a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-6l-4 4v-4H4z" />
    </svg>
  )
}

/* ─────────────────────── 03 Connect ─────────────────────── */

/**
 * Connect panel topology (design coords, 358×421):
 *
 *      Web App (108,46)
 *           |  sync
 *           v
 *   +-----------+      sync     +-------------+
 *   | API Gateway| ----------->| Order Service|
 *   |  (108,126) |              |  (252,126)  |
 *   +-----------+              +------+------+
 *                                     | streaming  |  async
 *                                     v             v
 *                              PostgreSQL       Order Events
 *                               (188,232)        (308,232)
 *                                                    |  async
 *                                                    v
 *                                                 Redis
 *                                                (308,322)
 *
 *   Tool rail occupies ~ left:12 → right:48
 *   Legend pinned to bottom 16px from canvas bottom
 */
function ConnectPanel() {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { pathLength: 1, opacity: 1, transition: { duration: 1.5, ease: 'easeInOut', delay: 0.5 } },
  }

  return (
    <GridCanvas>
      <motion.svg
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="pointer-events-none absolute inset-0"
        width={CANVAS_VB.w}
        height={CANVAS_VB.h}
        viewBox={`0 0 ${CANVAS_VB.w} ${CANVAS_VB.h}`}
        aria-hidden="true"
      >
        <defs>
          <marker id="arrowAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#ffb000" />
          </marker>
          <marker id="arrowGrey2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#7a766f" />
          </marker>
        </defs>

        {/* SYNC: solid amber */}
        <g fill="none" stroke="#ffb000" strokeWidth={1.6} markerEnd="url(#arrowAmber)">
          {/* Web App → API Gateway */}
          <motion.path variants={pathVariants} d="M80 61 V82" />
          {/* API Gateway → Order Service */}
          <motion.path variants={pathVariants} d="M141 116 H157" />
        </g>

        {/* ASYNC: dashed amber */}
        <g fill="none" stroke="#ffb000" strokeWidth={1.4} strokeDasharray="4 4" markerEnd="url(#arrowAmber)">
          {/* Order Service → Order Events */}
          <motion.path variants={pathVariants} d="M281 116 H296 V204" />
          {/* Order Events → Redis */}
          <motion.path variants={pathVariants} d="M281 242 V274" />
        </g>

        {/* STREAMING: dashed grey */}
        <g fill="none" stroke="#7a766f" strokeWidth={1.4} strokeDasharray="4 4" markerEnd="url(#arrowGrey2)">
          {/* Order Service → PostgreSQL */}
          <motion.path variants={pathVariants} d="M220 148 V180 H150 V212" />
        </g>
      </motion.svg>

      <Node x={80} y={36} icon={Globe} label="Web App" />
      <Node x={80} y={116} icon={Network} label="API Gateway" w={114} h={56} active handles />
      <Node x={220} y={116} icon={Box} label="Order Service" w={114} h={56} active handles />
      <DatabaseNode x={150} y={254} label="PostgreSQL" />
      <Node x={281} y={224} icon={Server} label="Order Events" w={108} h={36} compact />
      <DatabaseNode x={281} y={316} label="Redis" />

      <ConnectToolRail />
      <ConnectLegend />
    </GridCanvas>
  )
}

function ConnectToolRail() {
  return (
    <div className="absolute left-3 top-[60%] flex w-9 -translate-y-1/2 flex-col overflow-hidden rounded-[6px] border border-[#f3f0e8]/16 bg-[#111]">
      {[
        { icon: Link2, active: true, dashed: false },
        { icon: Minus, active: false, dashed: true },
        { icon: Link2, active: false, dashed: false, rotate: '-rotate-12' },
        { icon: CornerDownLeft, active: false, dashed: false },
      ].map((item, i) => (
        <div key={i} className="flex h-10 items-center justify-center border-b border-[#f3f0e8]/10 last:border-b-0">
          {item.dashed ? (
            <span className="block h-px w-5 border-t border-dashed border-[#aaa59b]" />
          ) : (
            <item.icon
              className={`${item.active ? 'h-3.5 w-3.5 text-[#ffb000]' : 'h-3.5 w-3.5 text-[#aaa59b]'} ${item.rotate ?? ''}`}
              strokeWidth={1.45}
            />
          )}
        </div>
      ))}
    </div>
  )
}

function ConnectLegend() {
  return (
    <div className="absolute bottom-4 left-3 right-3 flex h-10 items-center justify-center gap-3 rounded-[6px] border border-[#f3f0e8]/16 bg-[#111] px-3 text-[10.5px] tracking-[-0.02em] text-[#d8d3ca]">
      <LegendItem solid color="#ffb000" label="Sync" />
      <LegendItem dashed color="#ffb000" label="Async" />
      <LegendItem dashed color="#aaa59b" label="Streaming" />
      <LegendItem solid color="#aaa59b" label="Response" />
    </div>
  )
}

function LegendItem({ solid, dashed, color, label }: { solid?: boolean; dashed?: boolean; color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5 whitespace-nowrap">
      <span
        className="block h-px w-5"
        style={
          solid
            ? { backgroundColor: color }
            : dashed
              ? { borderTop: `1px dashed ${color}` }
              : undefined
        }
      />
      {label}
    </span>
  )
}

/* ─────────────────────── 04 Configure ─────────────────────── */

function ConfigurePanel() {
  return (
    <div className="h-full p-4 text-[#d8d3ca]">
      <div className="h-full rounded-[5px] border border-[#f3f0e8]/14 bg-[#0d0d0d]">
        <div className="flex h-[52px] items-center justify-between border-b border-[#f3f0e8]/10 px-4">
          <div className="flex items-center gap-3 text-[14px] text-[#f3f0e8]">
            <Box className="h-5 w-5" strokeWidth={1.4} /> Order Service
          </div>
          <X className="h-4 w-4 text-[#aaa59b]" strokeWidth={1.4} />
        </div>
        <div className="space-y-[9px] p-3.5 text-[12px]">
          <FormRow label="Replicas" value="3" controls />
          <FormRow label="Protocol" value="gRPC" select />
          <FormRow label="Timeout" value="2s" active />
          <FormRow label="Queue" value="Order Events (RabbitMQ)" select />
          <FormRow label="Database" value="PostgreSQL (orders)" select />
          <FormRow label="Cache" value="Redis (orders_cache)" select />
          <div className="grid grid-cols-[56px_1fr] gap-2">
            <span className="pt-2 text-[#aaa59b]">Notes</span>
            <div className="h-[58px] rounded-[4px] border border-[#f3f0e8]/14 bg-[#090909] p-2 leading-[1.35] text-[#d8d3ca]">
              Handles order lifecycle, pricing, and orchestration.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function FormRow({
  label,
  value,
  active,
  select,
  controls,
}: {
  label: string
  value: string
  active?: boolean
  select?: boolean
  controls?: boolean
}) {
  return (
    <div className="grid grid-cols-[56px_1fr] items-center gap-2">
      <span className="text-[#aaa59b]">{label}</span>
      {controls ? (
        <div className="flex items-center gap-2">
          <div className="flex h-8 flex-1 items-center rounded-[4px] border border-[#f3f0e8]/14 bg-[#090909] px-3 text-[#d8d3ca]">
            {value}
          </div>
          <div className="flex h-8 items-center overflow-hidden rounded-[4px] border border-[#f3f0e8]/14 bg-[#090909]">
            <button className="flex h-full items-center px-2 text-[#aaa59b]" type="button" aria-label="decrease">
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="h-full w-px bg-[#f3f0e8]/12" />
            <button className="flex h-full items-center px-2 text-[#aaa59b]" type="button" aria-label="increase">
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <div
          className={`flex h-8 items-center overflow-hidden whitespace-nowrap rounded-[4px] border bg-[#090909] px-3 text-[#d8d3ca] ${
            active ? 'border-[#ffb000] text-[#ffb000]' : 'border-[#f3f0e8]/14'
          }`}
        >
          <span className="truncate">{value}</span>
          {select && <ChevronDown className="ml-auto h-4 w-4 shrink-0 text-[#aaa59b]" strokeWidth={1.4} />}
        </div>
      )}
    </div>
  )
}

/* ─────────────────────── 05 Review ─────────────────────── */

function ReviewPanel() {
  return (
    <div className="h-full p-4 text-[#d8d3ca]">
      <div className="flex h-full flex-col rounded-[5px] border border-[#f3f0e8]/14 bg-[#0d0d0d] px-3.5 py-4">
        <div className="flex gap-6 border-b border-[#f3f0e8]/12 text-[12.5px]">
          <span className="-mb-px border-b-[2px] border-[#ffb000] pb-2.5 text-[#f3f0e8]">Analysis</span>
          <span className="pb-2.5 text-[#8d8982]">Simulation</span>
        </div>
        <div className="mt-2.5 text-[12px] text-[#aaa59b]">Issues (2)</div>
        <Issue active title="Add queue before payment retry path." />
        <Issue title="Inventory service has no circuit breaker." />
        <div className="mt-3 border-t border-[#f3f0e8]/12 pt-2.5 text-[12px] text-[#aaa59b]">Export</div>
        <div className="mt-1.5 grid grid-cols-2 gap-1.5">
          <ExportButton icon={FileImage} label="PNG" />
          <ExportButton icon={FileCode2} label="SVG" />
          <ExportButton icon={FileText} label="PDF" />
          <ExportButton icon={FileJson} label="JSON" />
        </div>
        <div className="mt-2.5 text-[12px] text-[#aaa59b]">Share link</div>
        <button
          type="button"
          className="mt-1 flex h-8 w-full items-center gap-2 rounded-[4px] border border-[#f3f0e8]/16 px-2.5 text-left text-[12px] text-[#d8d3ca]"
        >
          <Link2 className="h-3.5 w-3.5" strokeWidth={1.4} /> Create share link
          <ArrowRight className="ml-auto h-3.5 w-3.5" strokeWidth={1.4} />
        </button>
      </div>
    </div>
  )
}

function Issue({ active, title }: { active?: boolean; title: string }) {
  return (
    <div
      className={`mt-2 flex gap-2 rounded-[6px] border p-2.5 text-[12px] leading-[1.35] ${
        active ? 'border-[#ffb000] text-[#ffb000]' : 'border-transparent text-[#aaa59b]'
      }`}
    >
      <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.4} />
      <span className="flex-1">{title}</span>
      {active && <ArrowRight className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.4} />}
    </div>
  )
}

function ExportButton({ icon: Icon, label }: { icon: typeof Box; label: string }) {
  return (
    <button
      type="button"
      className="flex h-8 items-center gap-2 rounded-[4px] border border-[#f3f0e8]/16 px-2.5 text-[11.5px] text-[#d8d3ca]"
    >
      <Icon className="h-3.5 w-3.5" strokeWidth={1.4} /> {label}
    </button>
  )
}

/* ─────────────────────── frame + cube ─────────────────────── */

function WorkflowFrame() {
  return (
    <>
      <div className="absolute left-[16px] top-0 h-full w-px bg-[#f3f0e8]/10" />
      <div className="absolute right-[16px] top-0 h-full w-px bg-[#f3f0e8]/10" />
      <div className="absolute left-0 top-[16px] h-px w-full bg-[#f3f0e8]/10" />
      <div className="absolute bottom-[28px] left-0 h-px w-full bg-[#f3f0e8]/10" />
      {[
        ['left-3', 'top-3'],
        ['right-3', 'top-3'],
        ['left-3', 'bottom-6'],
        ['right-3', 'bottom-6'],
      ].map(([x, y]) => (
        <div key={`${x}-${y}`} className={`absolute ${x} ${y} h-4 w-4`}>
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#f3f0e8]/45" />
          <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[#f3f0e8]/45" />
        </div>
      ))}
    </>
  )
}

function CubeMark() {
  return (
    <svg aria-hidden="true" className="h-9 w-9 text-[#ffb000]" viewBox="0 0 36 36" fill="none">
      <path d="M18 3.5 32 11.25v15.5L18 34.5 4 26.75v-15.5L18 3.5Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.35" />
      <path d="M18 18.95v15.1M4.7 11.65 18 18.95l13.3-7.3" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.35" />
    </svg>
  )
}

