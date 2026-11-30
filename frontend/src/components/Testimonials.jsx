import React, { useState, useEffect, useRef } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    headline: "Dream career opportunity within two weeks",
    quote:
      "Nexora completely transformed my job hunt. The AI skill-matching matched me with high-impact engineering roles that aligned with my tech stack and compensation goals. Landed my dream offer in just 14 days!",
    name: "Priya Sharma",
    role: "Senior Frontend Engineer",
    company: "TechNova Cloud",
    category: "Job Seeker",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=160&h=160",
    initials: "PS",
    gradient: "from-[#1D63ED] to-[#00D4D0]",
  },
  {
    id: 2,
    headline: "Closed 8 critical engineering roles in one quarter",
    quote:
      "As a fast-growing startup, hiring verified senior engineers used to be our biggest bottleneck. Nexora streamlined our talent pipeline with pre-assessed candidates and halved our hiring cycle time.",
    name: "Rahul Mehta",
    role: "Head of Talent Acquisition",
    company: "ScaleGrid Systems",
    category: "Employer",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=160&h=160",
    initials: "RM",
    gradient: "from-[#FF5C38] to-[#FFA726]",
  },
  {
    id: 3,
    headline: "Intuitive application tracking and transparent replies",
    quote:
      "The real-time application updates and direct employer messaging eliminated the black hole feeling of typical job boards. Nexora is by far the most modern, elegant hiring experience available today.",
    name: "Sneha Verma",
    role: "Lead Product Designer",
    company: "Starlight Digital",
    category: "Job Seeker",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=160&h=160",
    initials: "SV",
    gradient: "from-[#00C7B5] to-[#1D63ED]",
  },
  {
    id: 4,
    headline: "Unmatched talent quality for high-growth tech teams",
    quote:
      "The candidate profiles and technical verification on Nexora are remarkable. We hired three full-stack architects who integrated seamlessly and contributed to production from day one.",
    name: "Vikram Sengupta",
    role: "VP of Engineering",
    company: "Aura Dynamics",
    category: "Employer",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=160&h=160",
    initials: "VS",
    gradient: "from-[#6366F1] to-[#3B82F6]",
  },
  {
    id: 5,
    headline: "Upfront salary clarity with zero recruiter spam",
    quote:
      "Every listing has verified salary bands and explicit requirements. Nexora respected my time, protected my privacy, and helped me negotiate a 40% compensation bump with a tier-1 product firm.",
    name: "Ananya Patel",
    role: "Full Stack Developer",
    company: "FinTech Prime",
    category: "Job Seeker",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=160&h=160",
    initials: "AP",
    gradient: "from-[#092C78] to-[#1D63ED]",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const total = testimonials.length;

  // Touch swipe support
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  // Optional subtle autoplay when not hovering
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => clearInterval(interval);
  }, [isHovered, total]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-10 sm:py-14 lg:py-16 bg-gradient-to-b from-[#FAFCFF] via-white to-[#F8FAFC]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ── Soft Ambient Glows in Background ── */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-gradient-to-r from-blue-100/40 via-sky-50/50 to-blue-100/40 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ── Header ── */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#0B2559] tracking-tight leading-tight mb-3">
            What Our Users Say
          </h2>

          {/* Subtitle */}
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Real stories from job seekers who transformed their careers and employers who built high-performing teams with Nexora.
          </p>
        </div>

        {/* ════════ 3D CENTER-FOCUSED SLIDING CAROUSEL ════════ */}
        <div
          className="relative w-full max-w-5xl mx-auto h-[410px] sm:h-[430px] flex items-center justify-center select-none"
          style={{ perspective: "1200px" }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {testimonials.map((item, index) => {
            // Calculate cyclic offset relative to active card
            let offset = (index - activeIndex) % total;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const isActive = offset === 0;
            const isPrev = offset === -1;
            const isNext = offset === 1;
            const isFarPrev = offset === -2;
            const isFarNext = offset === 2;

            // Determine visibility & 3D styling based on offset
            let transform = "";
            let zIndex = 0;
            let opacity = 0;
            let pointerEvents = "none";
            let filter = "none";

            if (isActive) {
              transform = "translateX(0%) translateZ(0px) scale(1)";
              zIndex = 30;
              opacity = 1;
              pointerEvents = "auto";
              filter = "drop-shadow(0 20px 30px rgba(11, 37, 89, 0.12))";
            } else if (isPrev) {
              transform = "translateX(-58%) translateZ(-90px) scale(0.88)";
              zIndex = 20;
              opacity = 0.65;
              pointerEvents = "auto";
              filter = "drop-shadow(0 10px 20px rgba(0, 0, 0, 0.05)) blur(0.5px)";
            } else if (isNext) {
              transform = "translateX(58%) translateZ(-90px) scale(0.88)";
              zIndex = 20;
              opacity = 0.65;
              pointerEvents = "auto";
              filter = "drop-shadow(0 10px 20px rgba(0, 0, 0, 0.05)) blur(0.5px)";
            } else if (isFarPrev) {
              transform = "translateX(-108%) translateZ(-180px) scale(0.76)";
              zIndex = 10;
              opacity = 0.28;
              pointerEvents = "none";
              filter = "blur(1.5px)";
            } else if (isFarNext) {
              transform = "translateX(108%) translateZ(-180px) scale(0.76)";
              zIndex = 10;
              opacity = 0.28;
              pointerEvents = "none";
              filter = "blur(1.5px)";
            } else {
              transform = "translateX(0%) translateZ(-250px) scale(0.6)";
              zIndex = 0;
              opacity = 0;
            }

            return (
              <div
                key={item.id}
                onClick={() => {
                  if (isPrev) prevSlide();
                  if (isNext) nextSlide();
                }}
                className={`absolute w-[88%] max-w-[340px] sm:max-w-[420px] md:max-w-[440px] transition-all duration-500 ease-out cursor-pointer ${
                  !isActive ? "hover:opacity-85" : "cursor-default"
                }`}
                style={{
                  transform,
                  zIndex,
                  opacity,
                  pointerEvents,
                  filter,
                  willChange: "transform, opacity, filter",
                }}
              >
                {/* ── Testimonial Card Content ── */}
                <div
                  className={`relative rounded-3xl p-6 sm:p-7 sm:py-8 bg-white border transition-colors duration-300 ${
                    isActive
                      ? "border-slate-200/90 shadow-2xl shadow-blue-900/10"
                      : "border-slate-100/90 shadow-md bg-slate-50/70"
                  }`}
                >
                  {/* Top Bar: Five Stars + Category Pill */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-amber-400 fill-amber-400"
                        />
                      ))}
                    </div>
                    <span
                      className={`text-[10.5px] font-bold px-2.5 py-0.5 rounded-full ${
                        item.category === "Employer"
                          ? "bg-amber-50 text-amber-700 border border-amber-200/60"
                          : "bg-blue-50 text-[#1D63ED] border border-blue-200/60"
                      }`}
                    >
                      {item.category}
                    </span>
                  </div>

                  {/* Headline Quote */}
                  <h3 className="text-base sm:text-[17px] font-extrabold text-[#0B2559] tracking-tight leading-snug mb-2.5">
                    "{item.headline}"
                  </h3>

                  {/* Detailed Testimonial Text */}
                  <p className="text-slate-500 text-xs sm:text-[13px] leading-relaxed mb-6 line-clamp-4 min-h-[72px]">
                    {item.quote}
                  </p>

                  {/* Subtle Separator */}
                  <div className="w-full h-px bg-slate-100 mb-5" />

                  {/* Author Row */}
                  <div className="flex items-center gap-3">
                    {/* Avatar Image with Fallback */}
                    <div className="relative w-11 h-11 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-slate-100 shadow-xs">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                          e.currentTarget.nextSibling.style.display = "flex";
                        }}
                      />
                      <div
                        className={`hidden w-full h-full bg-gradient-to-br ${item.gradient} items-center justify-center text-white text-xs font-bold`}
                      >
                        {item.initials}
                      </div>
                    </div>

                    {/* Author Details */}
                    <div className="text-left overflow-hidden">
                      <h4 className="text-sm font-bold text-[#0B2559] leading-tight truncate">
                        {item.name}
                      </h4>
                      <p className="text-[11.5px] text-slate-400 mt-0.5 truncate">
                        {item.role} • <span className="text-slate-500 font-medium">{item.company}</span>
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* ════════ CAROUSEL CONTROLS: ARROWS & DOTS ════════ */}
        <div className="flex items-center justify-center gap-4 mt-6 sm:mt-8">
          
          {/* Circular Left Arrow Button */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous testimonial"
            className="w-11 h-11 rounded-full bg-white border border-slate-200/90 shadow-md shadow-slate-200/50 flex items-center justify-center text-[#0B2559] hover:bg-[#F8FAFC] hover:border-[#1D63ED]/30 hover:text-[#1D63ED] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Indicator Dots */}
          <div className="flex items-center gap-2 px-2">
            {testimonials.map((_, dotIndex) => (
              <button
                key={dotIndex}
                type="button"
                onClick={() => setActiveIndex(dotIndex)}
                aria-label={`Go to testimonial ${dotIndex + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  dotIndex === activeIndex
                    ? "w-7 h-2.5 bg-[#0B2559] shadow-xs"
                    : "w-2.5 h-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>

          {/* Circular Right Arrow Button */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next testimonial"
            className="w-11 h-11 rounded-full bg-white border border-slate-200/90 shadow-md shadow-slate-200/50 flex items-center justify-center text-[#0B2559] hover:bg-[#F8FAFC] hover:border-[#1D63ED]/30 hover:text-[#1D63ED] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

        </div>

      </div>
    </section>
  );
}
