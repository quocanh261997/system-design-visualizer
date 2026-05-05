export function SchemaShowcase() {
  const tables = [
    {
      name: 'users',
      color: '#6366f1',
      columns: [
        { name: 'id', type: 'uuid', pk: true },
        { name: 'email', type: 'varchar(255)', pk: false },
        { name: 'name', type: 'varchar(100)', pk: false },
        { name: 'created_at', type: 'timestamp', pk: false },
      ],
    },
    {
      name: 'posts',
      color: '#22c55e',
      columns: [
        { name: 'id', type: 'uuid', pk: true },
        { name: 'user_id', type: 'uuid FK', pk: false },
        { name: 'title', type: 'varchar(200)', pk: false },
        { name: 'content', type: 'text', pk: false },
      ],
    },
  ]

  return (
    <div className="relative rounded-2xl border border-white/[0.06] bg-[#0c0c10] aspect-[16/9] overflow-hidden p-6 md:p-10">
      <div className="relative flex items-center justify-center gap-12 h-full">
        {tables.map((table) => (
          <div
            key={table.name}
            className="rounded-xl border border-white/[0.08] bg-[#141418] overflow-hidden min-w-[160px]"
          >
            <div
              className="px-3.5 py-2 border-b border-white/[0.06] flex items-center gap-2"
            >
              <div
                className="w-2 h-2 rounded-sm shrink-0"
                style={{ backgroundColor: table.color }}
              />
              <span className="text-[12px] font-medium text-[#a0a0a6]">{table.name}</span>
            </div>
            <div className="p-2 space-y-0.5">
              {table.columns.map((col) => (
                <div key={col.name} className="flex items-center gap-2 px-1.5 py-1">
                  {col.pk && (
                    <span className="text-[8px] font-mono px-1 py-0.5 rounded bg-[#6366f1]/20 text-[#6366f1]">PK</span>
                  )}
                  <span className="text-[11px] text-[#888]">{col.name}</span>
                  <span className="ml-auto text-[10px] font-mono text-[#555]">{col.type}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ overflow: 'visible' }}
        >
          <line
            x1="50%" y1="42%" x2="50%" y2="58%"
            stroke="#6366f1"
            strokeWidth="1"
            strokeOpacity="0.3"
            strokeDasharray="4 4"
          />
        </svg>
      </div>
    </div>
  )
}
