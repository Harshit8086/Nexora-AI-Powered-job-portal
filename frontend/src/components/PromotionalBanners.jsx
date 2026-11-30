import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import studentImg from "../assets/Student.png";
import recruitImg from "../assets/recruit.png";

export default function PromotionalBanners() {
  return (
    <section id="employers" className="py-6 sm:py-8 md:py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">

          {/* ════════ For Job Seekers ════════ */}
          <div
            className="relative overflow-hidden rounded-[26px] sm:rounded-[30px] border border-[#cbe4f7]/70 bg-gradient-to-r from-[#eef7fe] via-[#e6f3fd] to-[#d6ecfd] shadow-xs flex items-center"
            style={{ minHeight: "225px" }}
          >
            {/* Soft background cloud shape behind student */}
            <div className="absolute right-0 bottom-0 w-[55%] h-full pointer-events-none select-none overflow-hidden">
              <svg
                viewBox="0 0 320 240"
                className="absolute right-0 bottom-0 w-full h-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M100 240 C75 185 80 130 115 85 C145 45 195 20 250 15 C285 10 320 25 320 50 L320 240 Z"
                  fill="#c0e1fc"
                  fillOpacity="0.55"
                />
                <circle cx="230" cy="80" r="75" fill="#d2ebfd" fillOpacity="0.45" />
              </svg>
            </div>

            {/* Cyan spark rays (left of student's head) */}
            <div className="absolute top-6 right-[145px] sm:right-[175px] pointer-events-none select-none z-10">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <rect x="18" y="5" width="3.5" height="10" rx="1.75" fill="#0095FF" transform="rotate(-35 18 5)" />
                <rect x="11" y="14" width="3.5" height="10" rx="1.75" fill="#0095FF" transform="rotate(-70 11 14)" />
                <rect x="12" y="23" width="3.5" height="10" rx="1.75" fill="#0095FF" transform="rotate(-105 12 23)" />
              </svg>
            </div>

            {/* Left Content */}
            <div className="relative z-10 p-5 sm:p-6 lg:p-7 max-w-[62%] sm:max-w-[60%] flex flex-col justify-center">
              {/* Title */}
              <h3 className="text-[1.35rem] sm:text-[1.5rem] lg:text-[1.65rem] font-extrabold text-[#092C78] leading-[1.18] mb-1.5">
                Build Your Career<br />
                with <span className="text-[#0084FF]">Confidence</span>
              </h3>

              {/* Subtitle */}
              <p className="text-[12px] sm:text-[13px] text-slate-600 leading-snug mb-4">
                Enhance your resume, showcase<br className="hidden sm:inline" /> your skills, and land your dream job.
              </p>

              {/* CTA Button */}
              <div>
                <Link
                  to="/jobs"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-[13px] font-semibold text-white bg-[#0084FF] hover:bg-[#0074E0] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                >
                  Explore Jobs
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Student Image */}
            <img
              src={studentImg}
              alt="Job Seeker"
              className="absolute right-1 sm:right-2 bottom-0 h-[92%] sm:h-[95%] max-h-[230px] w-auto object-contain object-bottom drop-shadow-md pointer-events-none select-none z-10"
            />
          </div>

          {/* ════════ For Employers ════════ */}
          <div
            className="relative overflow-hidden rounded-[26px] sm:rounded-[30px] border border-[#cbe4f7]/70 bg-gradient-to-r from-[#eef7fe] via-[#e6f3fd] to-[#d6ecfd] shadow-xs flex items-center"
            style={{ minHeight: "225px" }}
          >
            {/* Soft background cloud shape behind recruit man */}
            <div className="absolute right-0 bottom-0 w-[58%] h-full pointer-events-none select-none overflow-hidden">
              <svg
                viewBox="0 0 320 240"
                className="absolute right-0 bottom-0 w-full h-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M90 240 C65 190 60 145 85 105 C115 60 165 35 225 25 C265 18 305 30 320 55 L320 240 Z"
                  fill="#c0e1fc"
                  fillOpacity="0.6"
                />
                <circle cx="215" cy="85" r="85" fill="#d0ebfd" fillOpacity="0.5" />
                <ellipse cx="145" cy="180" rx="65" ry="60" fill="#b9defb" fillOpacity="0.4" />
              </svg>
            </div>

            {/* Cyan spark rays (right of man's head) */}
            <div className="absolute top-6 right-3 sm:right-5 pointer-events-none select-none z-10">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <rect x="15" y="4" width="3.5" height="10" rx="1.75" fill="#0095FF" transform="rotate(35 15 4)" />
                <rect x="22" y="12" width="3.5" height="10" rx="1.75" fill="#0095FF" transform="rotate(70 22 12)" />
                <rect x="21" y="21" width="3.5" height="10" rx="1.75" fill="#0095FF" transform="rotate(105 21 21)" />
              </svg>
            </div>

            {/* Left Content */}
            <div className="relative z-10 p-5 sm:p-6 lg:p-7 max-w-[62%] sm:max-w-[60%] flex flex-col justify-center">
              {/* Title */}
              <h3 className="text-[1.35rem] sm:text-[1.5rem] lg:text-[1.65rem] font-extrabold text-[#092C78] leading-[1.18] mb-1.5">
                Find the Best Talent<br />
                for <span className="text-[#0084FF]">Your Team</span>
              </h3>

              {/* Subtitle */}
              <p className="text-[12px] sm:text-[13px] text-slate-600 leading-snug mb-4">
                Post Jobs, Connect with Skilled<br className="hidden sm:inline" /> Professionals, and Grow Faster.
              </p>

              {/* CTA Button */}
              <div>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-[13px] font-semibold text-white bg-[#0084FF] hover:bg-[#0074E0] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                >
                  Post a Job
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Recruiter Image */}
            <img
              src={recruitImg}
              alt="Employer"
              className="absolute right-1 sm:right-2 bottom-0 h-[92%] sm:h-[95%] max-h-[230px] w-auto object-contain object-bottom drop-shadow-md pointer-events-none select-none z-10"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
