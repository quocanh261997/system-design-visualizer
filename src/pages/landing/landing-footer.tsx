export function LandingFooter() {
  return (
    <footer className="border-t border-white/[0.04] py-10">
      <div className="mx-auto max-w-[1200px] px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-[5px] bg-[#6366f1] flex items-center justify-center">
            <span className="text-[8px] font-bold text-white">SD</span>
          </div>
          <span className="text-[12px] text-[#555]">System Design Builder</span>
        </div>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12px] text-[#555] hover:text-[#888] transition-colors"
          >
            GitHub
          </a>
          <span className="text-[12px] text-[#333]">MIT License</span>
        </div>
      </div>
    </footer>
  )
}
