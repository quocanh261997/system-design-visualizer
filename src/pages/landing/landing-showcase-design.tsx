export function DesignShowcase() {
  return (
    <div className="relative rounded-2xl border border-white/[0.06] bg-[#0c0c10] aspect-[16/9] overflow-hidden">
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none" />
      <div className="absolute inset-0 p-6 md:p-10">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'radial-gradient(circle, #888 0.5px, transparent 0.5px)',
            backgroundSize: '20px 20px',
          }}
        />
        <div className="relative flex flex-col items-center gap-4 pt-6">
          <ShowcaseNode label="Client" color="#8b5cf6" />
          <ShowcaseEdge />
          <ShowcaseNode label="API Gateway" color="#6366f1" />
          <ShowcaseEdge />
          <div className="flex gap-8">
            <ShowcaseNode label="Auth Service" color="#22c55e" />
            <ShowcaseNode label="User Service" color="#22c55e" />
          </div>
          <ShowcaseEdge />
          <div className="flex gap-6">
            <ShowcaseNode label="PostgreSQL" color="#f97316" />
            <ShowcaseNode label="Redis" color="#ef4444" />
          </div>
        </div>
      </div>
    </div>
  )
}

function ShowcaseNode({ label, color }: { label: string; color: string }) {
  return (
    <div className="px-4 py-2 rounded-lg border border-white/[0.08] bg-[#171719] flex items-center gap-2.5">
      <div className="w-2.5 h-2.5 rounded-[3px] shrink-0" style={{ backgroundColor: color }} />
      <span className="text-[12px] text-[#a0a0a6] whitespace-nowrap">{label}</span>
    </div>
  )
}

function ShowcaseEdge() {
  return (
    <div className="w-px h-5 bg-gradient-to-b from-white/[0.15] to-white/[0.04]" />
  )
}
