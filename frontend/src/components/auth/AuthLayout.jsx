import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { ShieldCheck } from "lucide-react";
import NexoraLogo from "../common/NexoraLogo";

const AUTH_IMAGE = "https://res.cloudinary.com/rszkxigx/image/upload/v1794338533/bnr-1-1.png";

export default function AuthLayout({ title, description, children, footerText, footerLink, footerLinkText }) {
  return (
    <div className="min-h-screen flex bg-white">

      {/* ── Left panel — image (hidden on mobile) ─────────────────────────── */}
      <div className="hidden lg:flex lg:w-[48%] xl:w-[50%] relative overflow-hidden shrink-0">
        <img
          src={AUTH_IMAGE}
          alt="Nexora Platform"
          className="w-full h-full object-cover object-center"
        />
        {/* Soft gradient overlay for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#092C78]/90 via-[#0B2559]/35 to-transparent" />

        {/* Branding overlay — left panel */}
        <div className="absolute inset-x-8 bottom-8 text-white z-10 xl:inset-x-10 xl:bottom-10">
          <h2 className="text-3xl xl:text-4xl font-extrabold leading-tight text-white tracking-tight">
            Where Talent Meets <br />
            <span className="bg-gradient-to-r from-[#00D4D0] to-[#60A5FA] bg-clip-text text-transparent">
              Opportunity.
            </span>
          </h2>
          <p className="text-white/85 mt-2.5 text-xs xl:text-sm leading-relaxed max-w-sm">
            AI-driven job matching, instant applications, and verified global employers — all in one platform.
          </p>

          {/* Trust indicators matching Landing Page Stats */}
          <div className="flex items-center gap-4 xl:gap-5 mt-5">
            {[
              { dot: "bg-[#00D4D0]", text: "10K+ Active Jobs" },
              { dot: "bg-blue-400", text: "5K+ Companies" },
              { dot: "bg-emerald-400", text: "95% Success Rate" },
            ].map(({ dot, text }) => (
              <div key={text} className="flex items-center gap-1.5">
                <div className={`w-2 h-2 rounded-full ${dot} shadow-xs`} />
                <span className="text-xs text-white/95 font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right panel — form ────────────────────────────────────────────── */}
      <div className="flex-1 relative overflow-y-auto bg-gradient-to-br from-[#FAFCFF] via-[#F4F9FF] to-[#EAF4FE]">
        {/* Decorative soft glow blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-80 h-80 bg-blue-200/40 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-cyan-200/30 rounded-full blur-3xl" />
        </div>

        <div className="relative flex flex-col items-center justify-center min-h-screen py-5 px-4 sm:px-6 sm:py-7 lg:py-6">
          <div className="w-full max-w-md my-auto">

            {/* Official Nexora Logo */}
            <div className="flex flex-col items-center justify-center mb-3.5 sm:mb-4 animate-in fade-in slide-in-from-top-4 duration-500">
              <Link to="/" className="inline-block transition-opacity hover:opacity-90">
                <NexoraLogo size="large" showTagline={false} />
              </Link>
            </div>

            {/* Auth Card */}
            <Card className="border border-slate-200/80 shadow-xl shadow-blue-900/[0.04] backdrop-blur-md bg-white/95 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
              <CardHeader className="space-y-1 pt-5 pb-3 text-center">
                <CardTitle className="text-xl sm:text-2xl font-extrabold text-[#0B2559] tracking-tight">
                  {title}
                </CardTitle>
                {description && (
                  <CardDescription className="text-slate-500 text-xs sm:text-sm">
                    {description}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent className="pt-1 pb-5 sm:pb-6">{children}</CardContent>
            </Card>

            {/* Footer link */}
            {footerText && (
              <p className="text-center text-xs sm:text-sm text-slate-600 mt-4 sm:mt-5 animate-in fade-in slide-in-from-bottom-4 duration-700">
                {footerText}{" "}
                <Link
                  to={footerLink}
                  className="font-bold text-[#130F40] hover:text-[#1c165a] transition-colors underline-offset-4 hover:underline"
                >
                  {footerLinkText}
                </Link>
              </p>
            )}

            {/* Mobile trust indicators */}
            <div className="flex lg:hidden items-center justify-center gap-4 mt-4 text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#00C7B5]" />
                Secure
              </span>
              <span>•</span>
              <span>100% Free for Candidates</span>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}
