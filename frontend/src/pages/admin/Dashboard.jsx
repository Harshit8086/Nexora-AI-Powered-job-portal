import { useEffect, useMemo } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { Users, Briefcase, Building2, FileText, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import StatsCard from "@/components/admin/dashboard/StatsCard"
import RecentActivity from "@/components/admin/dashboard/RecentActivity"
import PlatformChart from "@/components/admin/dashboard/PlatformChart"
import RecentUsers from "@/components/admin/dashboard/RecentUsers"
import TopEmployers from "@/components/admin/dashboard/TopEmployers"
import QuickActions from "@/components/admin/dashboard/QuickActions"
import SystemHealth from "@/components/admin/dashboard/SystemHealth"
import { fetchAllUsers } from "@/store/adminUser/adminUserThunk"
import { fetchAllJobsAdmin } from "@/store/job/jobThunk"
import { fetchAllCompanies } from "@/store/company/companyThunk"

export default function AdminDashboard() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { users = [] } = useSelector((s) => s.adminUser)
  const { adminJobs: jobs = [] } = useSelector((s) => s.job)
  const { companies = [] } = useSelector((s) => s.company)

  useEffect(() => {
    dispatch(fetchAllUsers())
    dispatch(fetchAllJobsAdmin())
    dispatch(fetchAllCompanies())
  }, [dispatch])

  const stats = useMemo(() => {
    const now = new Date()
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())

    const newUsersThisWeek = users.filter((u) => u.createdAt && new Date(u.createdAt) >= oneWeekAgo).length
    const activeJobs = jobs.filter((j) => j.status === "OPEN")
    const jobsPostedToday = jobs.filter((j) => j.createdAt && new Date(j.createdAt) >= startOfToday).length
    const pendingCompanies = companies.filter((c) => c.status === "PENDING").length
    const verifiedCompanies = companies.filter((c) => c.status === "VERIFIED").length
    const totalApplications = jobs.reduce((sum, j) => sum + (j.applicationCount ?? 0), 0)

    return [
      {
        title: "Total Users",
        value: users.length.toLocaleString(),
        change: `${users.filter((u) => u.status === "ACTIVE").length} active`,
        trend: "up",
        icon: Users,
        color: "blue",
        description: `${newUsersThisWeek} joined this week`,
      },
      {
        title: "Active Jobs",
        value: activeJobs.length.toLocaleString(),
        change: `${jobs.length} total`,
        trend: "up",
        icon: Briefcase,
        color: "green",
        description: `${jobsPostedToday} posted today`,
      },
      {
        title: "Companies",
        value: companies.length.toLocaleString(),
        change: `${verifiedCompanies} verified`,
        trend: "up",
        icon: Building2,
        color: "purple",
        description: `${pendingCompanies} pending review`,
      },
      {
        title: "Applications",
        value: totalApplications.toLocaleString(),
        change: `${jobs.filter((j) => (j.applicationCount ?? 0) > 0).length} jobs applied`,
        trend: "up",
        icon: FileText,
        color: "orange",
        description: "Across all job listings",
      },
    ]
  }, [users, jobs, companies])

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard Overview</h1>
          <p className="text-sm text-slate-400 mt-0.5">{today}</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="gap-2 border-slate-200 text-slate-600 shadow-sm shrink-0"
        >
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Chart + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <PlatformChart users={users} jobs={jobs} />
        </div>
        <QuickActions />
      </div>

      {/* Recent Users + Top Employers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RecentUsers users={users} onViewAll={() => navigate("/admin/users")} />
        <TopEmployers companies={companies} jobs={jobs} onViewAll={() => navigate("/admin/companies")} />
      </div>

      {/* Activity Feed + System Health */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <RecentActivity users={users} jobs={jobs} companies={companies} />
        </div>
        <SystemHealth />
      </div>
    </div>
  )
}
