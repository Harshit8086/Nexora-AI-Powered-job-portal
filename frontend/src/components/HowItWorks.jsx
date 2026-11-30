import React from "react";
import { UserPlus, Search, Briefcase } from "lucide-react";

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-white py-10 sm:py-14 lg:py-16">
      {/* ── Soft Ambient Background Shapes ── */}
      {/* Top-left subtle ambient blur */}
      <div className="pointer-events-none absolute -top-20 -left-20 w-80 h-80 rounded-full bg-[#F0F6FF]/70 blur-3xl -z-10" />

      {/* Large subtle blue circular backdrop on the right matching reference image */}
      <div className="pointer-events-none absolute top-1/2 right-[-6%] -translate-y-1/2 w-[460px] h-[460px] lg:w-[540px] lg:h-[540px] rounded-full bg-gradient-to-br from-[#EBF2FE]/90 to-[#F5F8FF]/30 blur-[1px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ════════ DESKTOP LAYOUT (Integrated Header + Curved Timeline) ════════ */}
        <div className="hidden lg:block relative min-h-[500px] w-full">
          
          {/* ── Left Column: Headline, Subtitle & CTA ── */}
          <div className="absolute left-0 top-2 max-w-[340px] xl:max-w-[380px] z-30 text-left">
            {/* Eyebrow */}
            <p className="text-[#FF5C38] text-[11px] font-bold tracking-widest uppercase mb-2">
              HOW IT WORKS
            </p>

            {/* Headline */}
            <h2 className="text-3xl xl:text-[2.65rem] font-black text-[#0B2559] tracking-tight leading-[1.15] mb-3">
              We have best jobs <br />
              and best process
            </h2>

            {/* Description */}
            <p className="text-slate-500 text-sm leading-relaxed">
              Search verified listings, connect directly with hiring managers, and take the next leap in your career without friction.
            </p>
          </div>

          {/* ── S-Shaped Coral-Red Connecting Curve (SVG) ── */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
            viewBox="0 0 1100 540"
            fill="none"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <filter id="curveShadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#FF5C38" floodOpacity="0.25" />
              </filter>
            </defs>

            {/* Smooth connecting curve passing exactly through the 3 marker centers:
                Start: (70, 315)
                Marker 1 center: (210, 355)
                Marker 2 center: (530, 280)
                Marker 3 center: (825, 145)
            */}
            <path
              d="M 70,315 
                 C 115,345 155,355 210,355 
                 C 310,355 385,270 530,280 
                 C 650,290 735,165 825,145 
                 L 850,145"
              stroke="#FF5C38"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
              filter="url(#curveShadow)"
            />

            {/* Dashed line extension past Marker 3 (matching reference design) */}
            <line
              x1="850"
              y1="145"
              x2="890"
              y2="145"
              stroke="#FF5C38"
              strokeWidth="3.5"
              strokeDasharray="6 5"
              strokeLinecap="round"
            />
          </svg>

          {/* ════════ THREE STEP MARKERS & DETAILS ════════ */}

          {/* ── STEP 1: Bottom-Left (Marker at x: 210, y: 355) ── */}
          <div
            className="absolute z-20"
            style={{ left: "19.09%", top: "65.74%" }}
          >
            {/* Step Marker on Curve */}
            <div className="w-13 h-13 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-md shadow-[#FF5C38]/20 border-[2.5px] border-[#FF5C38] flex items-center justify-center transition-transform duration-300 hover:scale-110">
              <UserPlus className="w-5 h-5 text-[#FF5C38]" />
            </div>

            {/* Step Details & Watermark (Positioned below marker) */}
            <div className="relative -translate-x-4 pt-3 flex items-start gap-2">
              <div className="text-left max-w-[175px]">
                <h3 className="text-base font-bold text-[#0B2559] leading-tight mb-1">
                  Register Account
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Create your profile as a candidate or employer in minutes.
                </p>
              </div>

              {/* Watermark Number 1 to the right */}
              <span className="text-[5rem] font-black text-[#E2E8F0]/80 select-none pointer-events-none -mt-4 leading-none tracking-tighter">
                1
              </span>
            </div>
          </div>

          {/* ── STEP 2: Middle (Marker at x: 530, y: 280) ── */}
          <div
            className="absolute z-20"
            style={{ left: "48.18%", top: "51.85%" }}
          >
            {/* Step Marker on Curve */}
            <div className="w-13 h-13 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-md shadow-[#FF5C38]/20 border-[2.5px] border-[#FF5C38] flex items-center justify-center transition-transform duration-300 hover:scale-110">
              <Search className="w-5 h-5 text-[#FF5C38]" />
            </div>

            {/* Step Details & Watermark (Positioned below marker) */}
            <div className="relative -translate-x-4 pt-3 flex items-start gap-2">
              <div className="text-left max-w-[175px]">
                <h3 className="text-base font-bold text-[#0B2559] leading-tight mb-1">
                  Find the Right Job
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Discover curated roles matching your skills, salary, and preferences.
                </p>
              </div>

              {/* Watermark Number 2 to the right */}
              <span className="text-[5.2rem] font-black text-[#E2E8F0]/80 select-none pointer-events-none -mt-4 leading-none tracking-tighter">
                2
              </span>
            </div>
          </div>

          {/* ── STEP 3: Upper-Right (Marker at x: 825, y: 145) ── */}
          <div
            className="absolute z-20"
            style={{ left: "75.00%", top: "26.85%" }}
          >
            {/* Step Marker on Curve */}
            <div className="w-13 h-13 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-md shadow-[#FF5C38]/20 border-[2.5px] border-[#FF5C38] flex items-center justify-center transition-transform duration-300 hover:scale-110">
              <Briefcase className="w-5 h-5 text-[#FF5C38]" />
            </div>

            {/* Step Details & Watermark (Positioned below marker) */}
            <div className="relative -translate-x-4 pt-3 flex items-start gap-2">
              <div className="text-left max-w-[175px]">
                <h3 className="text-base font-bold text-[#0B2559] leading-tight mb-1">
                  Apply & Get Hired
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Apply with 1-click and get interview calls from top hiring companies.
                </p>
              </div>

              {/* Watermark Number 3 to the right */}
              <span className="text-[5.5rem] font-black text-[#E2E8F0]/80 select-none pointer-events-none -mt-4 leading-none tracking-tighter">
                3
              </span>
            </div>
          </div>

        </div>

        {/* ════════ MOBILE & TABLET LAYOUT: Vertical Zigzag Timeline ════════ */}
        <div className="lg:hidden text-left">
          {/* Header Area */}
          <div className="max-w-xl mb-10">
            <p className="text-[#FF5C38] text-[11px] font-bold tracking-widest uppercase mb-2">
              HOW IT WORKS
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0B2559] tracking-tight leading-tight mb-3">
              We have best jobs <br />
              and best process
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              Search verified listings, connect directly with hiring managers, and take the next leap in your career without friction.
            </p>
          </div>

          {/* Clean Vertical Connecting Line */}
          <div className="relative pl-8 sm:pl-10 space-y-9">
            {/* Vertical Coral Connecting Line */}
            <div className="absolute left-[23px] sm:left-[27px] top-6 bottom-6 w-[2.5px] bg-[#FF5C38] rounded-full" />

            {/* Mobile Step 1 */}
            <div className="relative flex items-start gap-4 sm:gap-5">
              {/* Marker on Line */}
              <div className="absolute -left-[35px] sm:-left-[39px] top-1 w-12 h-12 rounded-full bg-white border-2 border-[#FF5C38] shadow-md flex items-center justify-center flex-shrink-0">
                <UserPlus className="w-5 h-5 text-[#FF5C38]" />
              </div>

              <div className="pt-0.5 flex-1 flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#0B2559]">Register Account</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed max-w-sm">
                    Create your profile as a candidate or employer in minutes.
                  </p>
                </div>
                <span className="text-4xl sm:text-5xl font-black text-[#E2E8F0]/80 select-none leading-none -mt-1 ml-2">
                  1
                </span>
              </div>
            </div>

            {/* Mobile Step 2 */}
            <div className="relative flex items-start gap-4 sm:gap-5">
              {/* Marker on Line */}
              <div className="absolute -left-[35px] sm:-left-[39px] top-1 w-12 h-12 rounded-full bg-white border-2 border-[#FF5C38] shadow-md flex items-center justify-center flex-shrink-0">
                <Search className="w-5 h-5 text-[#FF5C38]" />
              </div>

              <div className="pt-0.5 flex-1 flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#0B2559]">Find the Right Job</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed max-w-sm">
                    Discover curated roles matching your skills, salary, and preferences.
                  </p>
                </div>
                <span className="text-4xl sm:text-5xl font-black text-[#E2E8F0]/80 select-none leading-none -mt-1 ml-2">
                  2
                </span>
              </div>
            </div>

            {/* Mobile Step 3 */}
            <div className="relative flex items-start gap-4 sm:gap-5">
              {/* Marker on Line */}
              <div className="absolute -left-[35px] sm:-left-[39px] top-1 w-12 h-12 rounded-full bg-white border-2 border-[#FF5C38] shadow-md flex items-center justify-center flex-shrink-0">
                <Briefcase className="w-5 h-5 text-[#FF5C38]" />
              </div>

              <div className="pt-0.5 flex-1 flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#0B2559]">Apply & Get Hired</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed max-w-sm">
                    Apply with 1-click and get interview calls from top hiring companies.
                  </p>
                </div>
                <span className="text-4xl sm:text-5xl font-black text-[#E2E8F0]/80 select-none leading-none -mt-1 ml-2">
                  3
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
