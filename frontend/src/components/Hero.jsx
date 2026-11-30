import { Link } from "react-router-dom";
import { ArrowRight, Briefcase } from "lucide-react";
import boyIllustration from "../assets/Boy.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-4 pb-8 sm:pt-6 sm:pb-10 lg:pt-8 lg:pb-12">
      {/* Decorative ambient background glow */}
      <div className="absolute top-10 right-0 w-[550px] h-[550px] bg-[#dff1fd]/35 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 items-center">

          {/* ════════ Left: Text Content ════════ */}
          <div className="lg:col-span-5 flex flex-col gap-4 relative z-10 text-left">
            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-black text-[#092C78] leading-[1.12] tracking-tight">
              Where Talent Meets{" "}
              <span className="bg-gradient-to-r from-[#0084FF] via-[#00C7B5] to-[#00D4D0] bg-clip-text text-transparent">
                Opportunity
              </span>
            </h1>

            {/* Impact Statement */}
            <p className="text-lg sm:text-xl font-extrabold text-[#092C78] tracking-tight">
              Your Next Career Starts Here
            </p>

            {/* Subheading */}
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-lg">
              Discover personalized job opportunities, connect with leading companies, and take your career to the next level with <span className="font-bold text-slate-800">AI</span>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-[4px] text-[15px] sm:text-base font-serif font-medium text-black bg-[#00F0C0] border-[1.5px] border-black shadow-[3.5px_3.5px_0px_#000] hover:shadow-[5px_5px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-150 cursor-pointer select-none"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-[4px] text-[15px] sm:text-base font-serif font-medium text-black bg-white border-[1.5px] border-black shadow-[3.5px_3.5px_0px_#000] hover:bg-[#00F0C0] hover:shadow-[5px_5px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-150 cursor-pointer select-none"
              >
                <Briefcase className="w-4 h-4 text-black" />
                <span>Post a Job</span>
              </Link>
            </div>
          </div>

          {/* ════════ Right: Cloud Backdrop + Transparent Boy Illustration ════════ */}
          <div className="lg:col-span-7 relative flex items-center justify-center lg:justify-end mt-4 lg:mt-0">
            <div className="relative w-full max-w-[580px] lg:max-w-[660px] flex items-center justify-center">

              {/* ── Soft Cloud Backdrop Shape ── */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
                <svg
                  viewBox="0 0 700 520"
                  className="w-[115%] h-[115%] max-w-none transform -translate-y-2 filter blur-[0.5px]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <radialGradient id="cloudGlow" cx="50%" cy="48%" r="48%">
                      <stop offset="0%" stopColor="#c5e4fc" stopOpacity="0.85" />
                      <stop offset="60%" stopColor="#d5ecfd" stopOpacity="0.65" />
                      <stop offset="90%" stopColor="#eaf5fe" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Organic Puffy Cloud Contour */}
                  <path
                    d="M 140,360 
                       C 70,320 60,240 100,185 
                       C 130,140 180,115 240,110 
                       C 270,55 350,35 430,55 
                       C 510,75 565,130 570,200 
                       C 630,220 670,280 655,350 
                       C 640,420 570,470 470,475 
                       C 340,480 210,460 140,360 Z"
                    fill="url(#cloudGlow)"
                  />
                  {/* Soft cloud puffy volumes */}
                  <circle cx="260" cy="210" r="130" fill="#d0e9fd" fillOpacity="0.65" />
                  <circle cx="430" cy="180" r="145" fill="#d9eefd" fillOpacity="0.75" />
                  <circle cx="535" cy="275" r="115" fill="#cae5fd" fillOpacity="0.6" />
                  <circle cx="355" cy="315" r="150" fill="#d3ecfd" fillOpacity="0.75" />
                  <circle cx="180" cy="280" r="105" fill="#c7e3fc" fillOpacity="0.55" />
                </svg>
              </div>

              {/* ── Boy.png (100% Transparent High-Res 3D Render) ── */}
              <img
                src={boyIllustration}
                alt="AI Job Portal Workspace"
                className="relative z-10 w-full h-auto object-contain select-none pointer-events-none drop-shadow-md"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
