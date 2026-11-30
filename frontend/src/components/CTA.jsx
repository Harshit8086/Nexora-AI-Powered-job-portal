import { Link } from "react-router-dom";
import { ArrowRight, Send } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-10 md:py-14">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-r from-[#f0f7ff] via-[#eaf6fa] to-[#E6FCFC] rounded-2xl border border-[#00D4D0]/15 px-6 md:px-12 py-8 md:py-10 overflow-hidden">

          {/* Decorative blobs */}
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-[#0755C9]/[0.04] rounded-full" />
          <div className="absolute -bottom-8 -right-8 w-28 h-28 bg-[#00D4D0]/[0.06] rounded-full" />

          <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">

            {/* Paper plane icon */}
            <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0755C9] to-[#00D4D0] flex items-center justify-center shadow-lg shadow-[#00D4D0]/25 -rotate-12">
              <Send className="w-6 h-6 text-white rotate-12" />
            </div>

            {/* Text */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-xl md:text-2xl font-extrabold text-[#092C78] mb-1">
                Ready to Start Your Journey?
              </h2>
              <p className="text-sm text-slate-400">
                Join thousands of job seekers and employers on Nexora!
              </p>
            </div>

            {/* Button */}
            <Link
              to="/register"
              className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#0755C9] to-[#00C7B5] shadow-lg shadow-[#00D4D0]/25 hover:shadow-xl hover:shadow-[#00D4D0]/35 hover:-translate-y-0.5 transition-all duration-200"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
