export function EstimateShowcase() {
  const inputs = [
    ['Daily Active Users', '100M'],
    ['Reads per user / day', '10'],
    ['Avg read size', '3 KB'],
    ['Write:Read ratio', '1:100'],
  ]
  const outputs = [
    ['Read QPS', '~11,574'],
    ['Peak QPS (3x)', '~34,722'],
    ['Storage / year', '~36.5 TB'],
    ['Bandwidth', '~33.7 MB/s'],
  ]

  return (
    <div className="relative rounded-2xl border border-white/[0.06] bg-[#0c0c10] aspect-[16/9] overflow-hidden p-6 md:p-10">
      <div className="relative max-w-md mx-auto flex flex-col justify-center h-full gap-4">
        <div className="text-[10px] text-[#555] uppercase tracking-wider font-medium">Inputs</div>
        <div className="space-y-2.5">
          {inputs.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between">
              <span className="text-[12px] text-[#666]">{k}</span>
              <span className="text-[12px] font-mono text-[#a0a0a6]">{v}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-white/[0.06] pt-4">
          <div className="text-[10px] text-[#555] uppercase tracking-wider font-medium mb-3">Results</div>
          <div className="space-y-2.5">
            {outputs.map(([k, v]) => (
              <div key={k} className="flex items-center justify-between">
                <span className="text-[12px] text-[#666]">{k}</span>
                <span className="text-[12px] font-mono font-medium text-[#6366f1]">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function AnalyzeShowcase() {
  const items: { status: 'success' | 'warning' | 'error'; text: string }[] = [
    { status: 'success', text: 'Load balancer distributes traffic across servers' },
    { status: 'success', text: 'Database has read replica configured' },
    { status: 'warning', text: 'No caching layer detected \u2014 consider adding Redis' },
    { status: 'warning', text: 'Single point of failure: API gateway has no redundancy' },
    { status: 'error', text: 'No message queue for async processing detected' },
    { status: 'success', text: 'CDN configured for static asset delivery' },
  ]
  const colors = { success: '#22c55e', warning: '#eab308', error: '#ef4444' }

  return (
    <div className="relative rounded-2xl border border-white/[0.06] bg-[#0c0c10] aspect-[16/9] overflow-hidden p-6 md:p-10">
      <div className="relative max-w-lg mx-auto flex flex-col justify-center h-full gap-2">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-3 px-3 py-2.5 rounded-lg bg-white/[0.015] border border-white/[0.04]"
          >
            <div
              className="w-2 h-2 rounded-full mt-1.5 shrink-0"
              style={{ backgroundColor: colors[item.status] }}
            />
            <span className="text-[12px] text-[#888] leading-relaxed">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ExportShowcase() {
  const formats = [
    { label: 'PNG', color: '#22c55e' },
    { label: 'SVG', color: '#6366f1' },
    { label: 'PDF', color: '#ef4444' },
    { label: 'JSON', color: '#eab308' },
  ]

  return (
    <div className="relative rounded-2xl border border-white/[0.06] bg-[#0c0c10] aspect-[16/9] overflow-hidden p-6 md:p-10">
      <div className="relative flex flex-col items-center justify-center gap-8 h-full">
        <div className="flex gap-4">
          {formats.map((f) => (
            <div
              key={f.label}
              className="w-20 h-24 rounded-xl border border-white/[0.08] bg-[#141418] flex flex-col items-center justify-center gap-2 hover:border-white/[0.14] transition-colors"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: f.color + '1a' }}
              >
                <span className="text-[10px] font-mono font-bold" style={{ color: f.color }}>
                  {f.label}
                </span>
              </div>
              <span className="text-[10px] text-[#666]">{f.label}</span>
            </div>
          ))}
        </div>
        <div className="w-72 h-36 rounded-lg border border-dashed border-white/[0.08] bg-white/[0.01] flex items-center justify-center">
          <span className="text-[11px] text-[#555]">Export preview</span>
        </div>
      </div>
    </div>
  )
}
