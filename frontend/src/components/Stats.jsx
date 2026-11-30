import { Briefcase, Users, Building2, Award } from "lucide-react";

const stats = [
  {
    icon: Briefcase,
    value: "10k+",
    label: "Active Job Listings",
    iconColor: "text-[#0755C9]",
  },
  {
    icon: Users,
    value: "50k+",
    label: "Job Seekers",
    iconColor: "text-[#00C7B5]",
  },
  {
    icon: Building2,
    value: "5K+",
    label: "Hiring Companies",
    iconColor: "text-[#0755C9]",
  },
  {
    icon: Award,
    value: "95%",
    label: "Success Rate",
    iconColor: "text-[#00C7B5]",
  },
];

export default function Stats() {
  return (
    <section className="bg-white py-2 md:py-4">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Horizontal Band with Top and Bottom Subtle Border Lines */}
        <div className="border-t border-b border-[#d8eaf8] py-6 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-0 sm:divide-x divide-[#d8eaf8]">
            {stats.map((s, i) => (
              <div
                key={i}
                className="flex items-center gap-4 sm:px-6 lg:px-8 justify-start sm:justify-center"
              >
                {/* Outline Icon */}
                <s.icon
                  className={`w-9 h-9 ${s.iconColor} flex-shrink-0`}
                  strokeWidth={2}
                />

                {/* Number & Label */}
                <div className="flex flex-col">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#092C78] tracking-tight leading-none mb-1">
                    {s.value}
                  </div>
                  <div className="text-xs sm:text-[13px] font-medium text-slate-500 leading-tight">
                    {s.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
