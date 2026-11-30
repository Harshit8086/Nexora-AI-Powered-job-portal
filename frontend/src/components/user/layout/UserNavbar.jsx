import { useState } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import nexoraSymbol from "@/assets/nexora_symbol.png"
import {
  Search,
  Bell,
  User,
  FileText,
  Sparkles,
  Settings,
  LogOut,
  ScrollText,
  Bookmark,
  MapPin,
  Menu,
  X,
} from "lucide-react"
import { logout } from "@/store/user/userAuth"

export default function UserNavbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const { savedJobs } = useSelector((state) => state.savedJob)

  const [searchQuery, setSearchQuery] = useState("")
  const [searchLocation, setSearchLocation] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    navigate(`/jobs?q=${searchQuery}&location=${searchLocation}`)
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate("/login")
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3 sm:gap-6">
          {/* ── Logo ────────────────────────────────────────────────────────── */}
          <Link to="/jobs" className="flex items-center gap-2.5 shrink-0 hover:opacity-95 transition-opacity">
            <img src={nexoraSymbol} alt="Nexora" className="h-9 w-9 object-contain" />
            <span className="text-xl font-extrabold tracking-tight text-[#0a1128]">
              Nexora
            </span>
          </Link>

          {/* ── Desktop Search Bar ─────────────────────────────────────────── */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center gap-2.5 flex-1 max-w-2xl mx-2 lg:mx-6">
            {/* Keyword Input */}
            <div className="relative flex-1">
              <div className="flex items-center bg-[#f1f4f9] rounded-full px-3.5 py-1.5 border border-transparent focus-within:border-slate-300 focus-within:bg-white transition-all">
                <Search className="h-4 w-4 text-slate-400 shrink-0 mr-2" />
                <input
                  type="text"
                  placeholder="Job title or keyword"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-none text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-0"
                />
              </div>
            </div>

            {/* Location Input */}
            <div className="relative w-40 lg:w-48">
              <div className="flex items-center bg-[#f1f4f9] rounded-full px-3.5 py-1.5 border border-transparent focus-within:border-slate-300 focus-within:bg-white transition-all">
                <MapPin className="h-4 w-4 text-slate-400 shrink-0 mr-2" />
                <input
                  type="text"
                  placeholder="Location"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="w-full bg-transparent border-none text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-0"
                />
              </div>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="bg-[#0a1128] hover:bg-[#151f46] text-white text-sm font-semibold px-6 py-2 rounded-full transition-all shadow-xs shrink-0 cursor-pointer"
            >
              Search
            </button>
          </form>

          {/* ── Right Navigation Links & Actions ───────────────────────────── */}
          <div className="flex items-center gap-4 lg:gap-6 shrink-0">
            {/* Jobs link */}
            <Link
              to="/jobs"
              className={`hidden md:block text-sm font-semibold transition-colors ${
                isActive("/jobs") ? "text-[#0a1128]" : "text-slate-600 hover:text-[#0a1128]"
              }`}
            >
              Jobs
            </Link>

            {/* AI Tools link */}
            <Link
              to="/ai-tools"
              className={`hidden md:flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                isActive("/ai-tools") ? "text-[#0a1128]" : "text-slate-600 hover:text-[#0a1128]"
              }`}
            >
              <Sparkles className="h-4 w-4 text-[#0a1128]" />
              AI Tools
            </Link>

            {/* AI Match link */}
            <Link
              to="/ai-match"
              className={`hidden md:flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                isActive("/ai-match") ? "text-[#0a1128]" : "text-slate-600 hover:text-[#0a1128]"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 text-[#0a1128]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="12" cy="12" r="1" fill="currentColor" />
              </svg>
              AI Match
            </Link>

            {/* Notification Bell */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="relative p-1.5 text-[#0a1128] hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
                  aria-label="Notifications"
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="space-y-2 p-2">
                  <div className="rounded-lg border p-3 hover:bg-slate-50 cursor-pointer">
                    <p className="text-sm font-medium">Application Update</p>
                    <p className="text-xs text-slate-600 mt-1">
                      Your application for Senior React Developer has been shortlisted
                    </p>
                    <p className="text-xs text-slate-400 mt-1">2 hours ago</p>
                  </div>
                  <div className="rounded-lg border p-3 hover:bg-slate-50 cursor-pointer">
                    <p className="text-sm font-medium">New Job Match</p>
                    <p className="text-xs text-slate-600 mt-1">
                      5 new jobs match your profile
                    </p>
                    <p className="text-xs text-slate-400 mt-1">5 hours ago</p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <div className="p-2">
                  <Button variant="ghost" className="w-full text-sm">
                    View all notifications
                  </Button>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User Avatar */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="h-9 w-9 rounded-full bg-[#0a1128] hover:bg-[#151f46] flex items-center justify-center text-white transition-colors cursor-pointer shadow-xs"
                  aria-label="User menu"
                >
                  <User className="h-5 w-5 text-white" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">{user?.name || "User"}</p>
                    <p className="text-xs text-slate-500">{user?.email || "user@example.com"}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate("/profile")}>
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/applications")}>
                  <FileText className="mr-2 h-4 w-4" />
                  My Applications
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/saved-jobs")}>
                  <Bookmark className="mr-2 h-4 w-4" />
                  Saved Jobs
                  {savedJobs?.length > 0 && (
                    <span className="ml-auto inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-brand text-white text-[10px] font-bold">
                      {savedJobs.length}
                    </span>
                  )}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/resumes")}>
                  <ScrollText className="mr-2 h-4 w-4" />
                  My Resumes
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/settings")}>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 text-slate-700 hover:text-slate-900 cursor-pointer"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* ── Mobile Search & Drawer ───────────────────────────────────────── */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 py-3 space-y-3">
            <form onSubmit={handleSearch} className="space-y-2">
              <div className="flex items-center bg-[#f1f4f9] rounded-full px-3.5 py-1.5">
                <Search className="h-4 w-4 text-slate-400 shrink-0 mr-2" />
                <input
                  type="text"
                  placeholder="Job title or keyword"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-none text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <div className="flex items-center bg-[#f1f4f9] rounded-full px-3.5 py-1.5">
                <MapPin className="h-4 w-4 text-slate-400 shrink-0 mr-2" />
                <input
                  type="text"
                  placeholder="Location"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="w-full bg-transparent border-none text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#0a1128] hover:bg-[#151f46] text-white text-xs font-semibold py-2.5 rounded-full transition-all"
              >
                Search
              </button>
            </form>
            <div className="flex flex-col gap-2 pt-2 border-t border-slate-100 text-sm font-semibold text-[#0a1128]">
              <Link to="/jobs" onClick={() => setMobileMenuOpen(false)} className="py-1">
                Jobs
              </Link>
              <Link to="/ai-tools" onClick={() => setMobileMenuOpen(false)} className="py-1 flex items-center gap-2">
                <Sparkles className="h-4 w-4" /> AI Tools
              </Link>
              <Link to="/ai-match" onClick={() => setMobileMenuOpen(false)} className="py-1 flex items-center gap-2">
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="12" cy="12" r="1" fill="currentColor" />
                </svg>
                AI Match
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
