import React from "react";
import { FileText, Target, MousePointerClick, BarChart3, TrendingUp } from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "AI Resume Builder",
    description: "Create an ATS-friendly, professional resume with intelligent AI assistance.",
    iconBg: "bg-gradient-to-tr from-blue-50 to-blue-100/80 text-[#1D63ED] border-blue-200/50",
    hoverBorder: "hover:border-blue-200",
    hoverShadow: "hover:shadow-blue-900/[0.08]",
  },
  {
    icon: Target,
    title: "Smart Job Matching",
    description: "Personalized job recommendations tailored to your exact skills and experience.",
    iconBg: "bg-gradient-to-tr from-indigo-50 to-indigo-100/80 text-[#4F46E5] border-indigo-200/50",
    hoverBorder: "hover:border-indigo-200",
    hoverShadow: "hover:shadow-indigo-900/[0.08]",
  },
  {
    icon: MousePointerClick,
    title: "One-Click Apply",
    description: "Instantly submit pre-filled applications with a single click to top employers.",
    iconBg: "bg-gradient-to-tr from-cyan-50 to-cyan-100/80 text-[#00A3FF] border-cyan-200/50",
    hoverBorder: "hover:border-cyan-200",
    hoverShadow: "hover:shadow-cyan-900/[0.08]",
  },
  {
    icon: BarChart3,
    title: "Application Tracking",
    description: "Real-time updates on candidate review, interview requests, and offers.",
    iconBg: "bg-gradient-to-tr from-amber-50 to-amber-100/80 text-[#D97706] border-amber-200/50",
    hoverBorder: "hover:border-amber-200",
    hoverShadow: "hover:shadow-amber-900/[0.08]",
  },
  {
    icon: TrendingUp,
    title: "Recruiter Insights",
    description: "Market salary benchmarks and profile analytics to accelerate your career growth.",
    iconBg: "bg-gradient-to-tr from-emerald-50 to-emerald-100/80 text-[#059669] border-emerald-200/50",
    hoverBorder: "hover:border-emerald-200",
    hoverShadow: "hover:shadow-emerald-900/[0.08]",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-10 sm:py-14 lg:py-16 bg-white overflow-hidden">
      {/* ── Soft Ambient Glows ── */}
      <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[650px] h-[300px] bg-gradient-to-b from-blue-50/70 to-transparent rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ── Section Header ── */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#0B2559] tracking-tight leading-tight mb-3">
            Everything You Need for a{" "}
            <span className="bg-gradient-to-r from-[#0084FF] to-[#00C7B5] bg-clip-text text-transparent">
              Successful Career
            </span>
          </h2>

          {/* Subtitle with corrected brand name */}
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            From intelligent AI matching to real-time status tracking — Nexora has you covered.
          </p>
        </div>

        {/* ── 5 Features Responsive Grid ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {features.map((item, index) => {
            const isLastOnMobile = index === features.length - 1;

            return (
              <div
                key={index}
                className={`group relative bg-white rounded-2xl sm:rounded-[22px] border border-slate-100 ${item.hoverBorder} p-5 sm:p-6 text-center shadow-xs ${item.hoverShadow} hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center justify-between cursor-default ${
                  isLastOnMobile ? "col-span-2 sm:col-span-1 max-w-[280px] sm:max-w-none mx-auto w-full" : ""
                }`}
              >
                {/* Subtle Hover Gradient Overlay */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-[22px] bg-gradient-to-b from-transparent via-transparent to-blue-50/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Icon Container with dual-tone gradient & soft border */}
                <div
                  className={`relative w-13 h-13 sm:w-14 sm:h-14 mb-4 rounded-2xl ${item.iconBg} border flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-110`}
                >
                  <item.icon className="w-6 h-6" strokeWidth={2} />
                </div>

                {/* Content */}
                <div className="relative z-10 flex-1 flex flex-col justify-start">
                  <h3 className="text-[14px] sm:text-[15px] font-bold text-[#0B2559] mb-2 leading-tight tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-[12px] sm:text-[12.5px] text-slate-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
