import React from "react";

// Company Logo SVGs with authentic branding
const companies = [
  {
    name: "Google",
    logo: (
      <div className="flex items-center gap-2">
        <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none">
          <path
            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
            fill="#4285F4"
          />
          <path
            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
            fill="#34A853"
          />
          <path
            d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.04 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
            fill="#FBBC05"
          />
          <path
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
            fill="#EA4335"
          />
        </svg>
        <span className="text-[17px] font-semibold tracking-tight text-slate-800">Google</span>
      </div>
    ),
  },
  {
    name: "Amazon",
    logo: (
      <div className="flex items-center">
        <svg className="h-6 w-auto" viewBox="0 0 100 30" fill="currentColor">
          {/* Amazon text */}
          <text
            x="2"
            y="20"
            fontFamily="sans-serif"
            fontWeight="bold"
            fontSize="21"
            letterSpacing="-0.5"
            fill="#092C78"
          >
            amazon
          </text>
          {/* Signature curved smile arrow */}
          <path
            d="M 12 24 Q 48 33 80 23"
            stroke="#FF9900"
            strokeWidth="2.8"
            fill="none"
            strokeLinecap="round"
          />
          <polygon points="76,21 83,23 79,27" fill="#FF9900" />
        </svg>
      </div>
    ),
  },
  {
    name: "Microsoft",
    logo: (
      <div className="flex items-center gap-2.5">
        <div className="grid grid-cols-2 gap-[2px] w-4 h-4 flex-shrink-0">
          <div className="bg-[#F25022] w-full h-full" />
          <div className="bg-[#7FBA00] w-full h-full" />
          <div className="bg-[#00A4EF] w-full h-full" />
          <div className="bg-[#FFB900] w-full h-full" />
        </div>
        <span className="text-[17px] font-semibold text-slate-800 tracking-tight">Microsoft</span>
      </div>
    ),
  },
  {
    name: "TCS",
    logo: (
      <div className="flex items-center">
        <span className="text-[25px] font-black tracking-tight bg-gradient-to-r from-[#FF7A00] via-[#E31B23] to-[#B50E72] bg-clip-text text-transparent lowercase leading-none">
          tcs
        </span>
      </div>
    ),
  },
  {
    name: "Deloitte",
    logo: (
      <div className="flex items-center">
        <span className="text-[18px] font-bold tracking-tight text-slate-800">
          Deloitte<span className="text-[#86BC25] font-black text-xl leading-none">.</span>
        </span>
      </div>
    ),
  },
  {
    name: "Infosys",
    logo: (
      <div className="flex items-center">
        <span className="text-[19px] font-bold tracking-tight text-[#007CC3] italic">
          Infosys
        </span>
      </div>
    ),
  },
];

export default function TrustedCompanies() {
  return (
    <section className="bg-white py-5 sm:py-6 md:py-8 overflow-hidden border-b border-slate-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Marquee Wrapper with soft gradient fade edges */}
        <div className="group relative w-full overflow-hidden">
          
          {/* Left Gradient Fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-32 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />

          {/* Right Gradient Fade */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-32 bg-gradient-to-l from-white via-white/80 to-transparent z-10" />

          {/* Marquee Track (Seamless infinite scroll) */}
          <div className="flex w-max animate-marquee items-center gap-14 sm:gap-20 md:gap-24 group-hover:[animation-play-state:paused]">
            
            {/* Primary Logo Set */}
            <div className="flex items-center gap-14 sm:gap-20 md:gap-24 flex-shrink-0">
              {companies.map((company, index) => (
                <div
                  key={`primary-${index}`}
                  className="flex items-center justify-center grayscale opacity-65 hover:grayscale-0 hover:opacity-100 hover:scale-105 transition-all duration-300 cursor-pointer select-none"
                  title={company.name}
                >
                  {company.logo}
                </div>
              ))}
            </div>

            {/* Duplicated Logo Set (For continuous loop, hidden from screen readers) */}
            <div
              className="flex items-center gap-14 sm:gap-20 md:gap-24 flex-shrink-0"
              aria-hidden="true"
            >
              {companies.map((company, index) => (
                <div
                  key={`duplicate-${index}`}
                  className="flex items-center justify-center grayscale opacity-65 hover:grayscale-0 hover:opacity-100 hover:scale-105 transition-all duration-300 cursor-pointer select-none"
                  tabIndex={-1}
                >
                  {company.logo}
                </div>
              ))}
            </div>

            {/* Triplicate Logo Set (Ensures zero blank space on ultra-wide monitors) */}
            <div
              className="flex items-center gap-14 sm:gap-20 md:gap-24 flex-shrink-0"
              aria-hidden="true"
            >
              {companies.map((company, index) => (
                <div
                  key={`triplicate-${index}`}
                  className="flex items-center justify-center grayscale opacity-65 hover:grayscale-0 hover:opacity-100 hover:scale-105 transition-all duration-300 cursor-pointer select-none"
                  tabIndex={-1}
                >
                  {company.logo}
                </div>
              ))}
            </div>

            {/* Quadruplicate Logo Set (Ensures 100% seamless wrap) */}
            <div
              className="flex items-center gap-14 sm:gap-20 md:gap-24 flex-shrink-0"
              aria-hidden="true"
            >
              {companies.map((company, index) => (
                <div
                  key={`quad-${index}`}
                  className="flex items-center justify-center grayscale opacity-65 hover:grayscale-0 hover:opacity-100 hover:scale-105 transition-all duration-300 cursor-pointer select-none"
                  tabIndex={-1}
                >
                  {company.logo}
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
