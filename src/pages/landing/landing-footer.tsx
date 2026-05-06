export function LandingFooter() {
  return (
    <footer className="w-full border-t border-[#141414] bg-[#020202] pt-16 pb-12 sm:pt-24 sm:pb-16">
      <div className="mx-auto w-full max-w-[1320px] px-6 md:px-8 xl:px-12">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between lg:gap-8">
          {/* Brand Column */}
          <div className="flex max-w-sm flex-col gap-6">
            <a href="/" className="flex items-center gap-3 text-[#f3f0e8] transition-opacity hover:opacity-80">
              <LogoMark />
              <span className="text-[18px] font-normal tracking-[-0.02em]">
                System Design Visualizer
              </span>
            </a>
            <p className="text-[15px] leading-relaxed text-[#75716a]">
              Make architecture visible. A local-first canvas for engineers, architects, and technical founders to map systems clearly.
            </p>
          </div>

          {/* Links Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-12 lg:gap-16">
            <div className="flex flex-col gap-4">
              <h4 className="text-[13px] font-medium tracking-wide text-[#f3f0e8]">Product</h4>
              <ul className="flex flex-col gap-3">
                {['Editor', 'Components', 'Templates', 'Changelog'].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="text-[14px] text-[#75716a] transition-colors hover:text-[#f3f0e8]">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-[13px] font-medium tracking-wide text-[#f3f0e8]">Resources</h4>
              <ul className="flex flex-col gap-3">
                {['Documentation', 'Guides', 'API', 'Community'].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="text-[14px] text-[#75716a] transition-colors hover:text-[#f3f0e8]">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="text-[13px] font-medium tracking-wide text-[#f3f0e8]">Company</h4>
              <ul className="flex flex-col gap-3">
                {['About', 'Blog', 'Terms', 'Privacy'].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="text-[14px] text-[#75716a] transition-colors hover:text-[#f3f0e8]">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between border-t border-[#141414] pt-8 sm:mt-24 sm:flex-row gap-4">
          <p className="text-[13px] text-[#75716a]">
            © {new Date().getFullYear()} System Design Visualizer. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#twitter" className="text-[#75716a] transition-colors hover:text-[#f3f0e8]">
              <span className="sr-only">Twitter</span>
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
              </svg>
            </a>
            <a href="#github" className="text-[#75716a] transition-colors hover:text-[#f3f0e8]">
              <span className="sr-only">GitHub</span>
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function LogoMark() {
  return (
    <svg
      aria-hidden="true"
      className="h-7 w-7 shrink-0 text-[#ffb000]"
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
