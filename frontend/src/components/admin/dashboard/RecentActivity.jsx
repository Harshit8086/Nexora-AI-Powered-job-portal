import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import { UserPlus, Briefcase, Building2 } from "lucide-react"

function formatTime(dt) {
  if (!dt) return "—"
  return new Date(dt).toLocaleDateString("en-US", { month: "short", day: "numeric" })
}

export default function RecentActivity({ users = [], jobs = [], companies = [] }) {
  const activities = [
    ...users.map((u) => ({
      id: `user-${u.id}`,
      title: "New user registered",
      desc: `${u.fullName || u.email} joined (${(u.role || "").replace("ROLE_", "")})`,
      time: formatTime(u.createdAt),
      ts: new Date(u.createdAt || 0).getTime(),
      icon: UserPlus,
      color: "text-brand",
      bg: "bg-blue-50",
    })),
    ...jobs.map((j) => ({
      id: `job-${j.id}`,
      title: `Job ${j.status === "OPEN" ? "published" : "created"}`,
      desc: `"${j.title}" (${j.applicationCount ?? 0} applications)`,
      time: formatTime(j.createdAt),
      ts: new Date(j.createdAt || 0).getTime(),
      icon: Briefcase,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    })),
    ...companies.map((c) => ({
      id: `company-${c.id}`,
      title: "Company registered",
      desc: `${c.name} (${c.status || "PENDING"})`,
      time: formatTime(c.createdAt),
      ts: new Date(c.createdAt || 0).getTime(),
      icon: Building2,
      color: "text-orange-600",
      bg: "bg-orange-50",
    })),
  ]
    .sort((a, b) => b.ts - a.ts)
    .slice(0, 12)

  return (
    <Card className="border-0 shadow-sm h-full">
      <CardHeader className="pb-3 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold text-slate-900">Recent Activity</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[340px]">
          {activities.length === 0 ? (
            <p className="px-6 py-10 text-center text-xs text-slate-400">No recent activity yet.</p>
          ) : (
          <div className="divide-y divide-slate-50">
            {activities.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.id}
                  className="flex items-start gap-3 px-6 py-3.5 hover:bg-slate-50/60 transition-colors"
                >
                  <div
                    className={cn(
                      "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                      item.bg
                    )}
                  >
                    <Icon className={cn("h-3.5 w-3.5", item.color)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 leading-tight">{item.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">{item.desc}</p>
                  </div>
                  <span className="text-[11px] text-slate-400 whitespace-nowrap shrink-0 mt-0.5">
                    {item.time}
                  </span>
                </div>
              )
            })}
          </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
