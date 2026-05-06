interface LandingNavProps {
  onStartApp: () => void
}

export function LandingNav({ onStartApp }: LandingNavProps) {
  return (
    <header className="absolute left-0 right-0 top-0 z-20">
      <div className="mx-auto flex h-[104px] w-full max-w-[1320px] items-start justify-between gap-4 px-6 pt-8 md:px-8 xl:px-12">
        <a href="/" className="flex min-w-0 items-center gap-3 text-[#f3f0e8]">
          <LogoMark />
          <span className="max-w-[170px] text-[18px] font-normal leading-[0.95] tracking-[-0.02em] md:max-w-none md:text-[21px] md:leading-none">
            System Design Visualizer
          </span>
        </a>

        <div className="hidden items-center gap-9 md:flex lg:gap-[46px]">
          <nav className="flex items-center gap-8 lg:gap-[45px]">
            {[
              ['Features', '#features'],
              ['Examples', '#examples'],
              ['Pricing', '#pricing'],
              ['Docs', '#docs'],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-[16px] font-normal leading-none text-[#e8e2d8] transition-colors hover:text-[#ffb000]"
              >
                {label}
              </a>
            ))}
          </nav>

          <button
            onClick={onStartApp}
            className="h-10 rounded border border-[#f3f0e8]/45 px-[22px] text-[16px] font-normal text-[#f3f0e8] transition-colors hover:border-[#ffb000] hover:text-[#ffb000]"
          >
            Sign in
          </button>
        </div>

        <button
          onClick={onStartApp}
          className="h-10 min-w-[72px] whitespace-nowrap rounded border border-[#f3f0e8]/45 px-4 text-[15px] font-normal text-[#f3f0e8] transition-colors hover:border-[#ffb000] hover:text-[#ffb000] md:hidden"
        >
          Sign in
        </button>
      </div>
    </header>
  )
}

function LogoMark() {
  return (
    <svg
      aria-hidden="true"
      className="h-8 w-8 shrink-0 text-[#ffb000] md:h-9 md:w-9"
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
