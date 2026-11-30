import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";
import { Menu, X, User } from "lucide-react";
import NexoraLogo from "./common/NexoraLogo";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const location = useLocation();

  const navLinks = [
    { label: "For Employers", to: location.pathname === "/" ? "#employers" : "/#employers", isRoute: false },
    { label: "Features", to: location.pathname === "/" ? "#features" : "/#features", isRoute: false },
    { label: "About", to: location.pathname === "/" ? "#about" : "/#about", isRoute: false },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-2xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        
        {/* Logo */}
        <Link to="/" className="flex-shrink-0 transition-opacity hover:opacity-90">
          <NexoraLogo size="default" showTagline={false} />
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8 lg:gap-9">
          {navLinks.map((link) => {
            const isActive = link.isRoute && location.pathname === link.to;

            return link.isRoute ? (
              <Link
                key={link.label}
                to={link.to}
                className={`group relative py-1 text-[14px] font-semibold transition-colors duration-200 ${
                  isActive ? "text-[#0084FF]" : "text-[#092C78]/80 hover:text-[#092C78]"
                }`}
              >
                <span>{link.label}</span>
                <span
                  className={`absolute -bottom-1 left-0 h-[2.5px] bg-[#00D4D0] rounded-full transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.to}
                className="group relative py-1 text-[14px] font-semibold text-[#092C78]/80 hover:text-[#092C78] transition-colors duration-200"
              >
                <span>{link.label}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-[2.5px] bg-[#00D4D0] rounded-full transition-all duration-300 group-hover:w-full" />
              </a>
            );
          })}
        </div>

        {/* Desktop Auth Actions */}
        <div className="hidden md:flex items-center gap-4">
          {isAuthenticated ? (
            <Link
              to={
                user?.role === "ROLE_ADMIN"
                  ? "/admin/dashboard"
                  : user?.role === "ROLE_EMPLOYER"
                  ? "/employer/dashboard"
                  : "/jobs"
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#0084FF] to-[#00D4D0] shadow-sm shadow-[#0084FF]/25 hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <User className="h-4 w-4" />
              Dashboard
            </Link>
          ) : (
            <>
              {/* Register */}
              <Link
                to="/register"
                className="font-serif text-[15px] font-medium text-slate-900 px-3.5 py-1.5 rounded-[3px] border border-transparent transition-all duration-150 hover:bg-[#00F0C0] hover:text-black hover:border-black hover:shadow-[3.5px_3.5px_0px_#000] hover:-translate-x-[2px] hover:-translate-y-[2px] active:translate-x-0 active:translate-y-0 active:shadow-none cursor-pointer select-none"
              >
                Register
              </Link>

              {/* Log in (Pops into cyan box with hard black shadow on hover) */}
              <Link
                to="/login"
                className="font-serif text-[15px] font-medium text-slate-900 px-4 py-1.5 rounded-[3px] border border-transparent transition-all duration-150 hover:bg-[#00F0C0] hover:text-black hover:border-black hover:shadow-[3.5px_3.5px_0px_#000] hover:-translate-x-[2px] hover:-translate-y-[2px] active:translate-x-0 active:translate-y-0 active:shadow-none cursor-pointer select-none"
              >
                Log in
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden p-2 text-[#092C78] hover:text-[#0084FF] transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white/98 backdrop-blur-md shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => {
              const isActive = link.isRoute && location.pathname === link.to;

              return link.isRoute ? (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`block px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive ? "bg-[#E6FCFC] text-[#0084FF]" : "text-[#092C78] hover:bg-slate-50"
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.to}
                  className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#092C78] hover:bg-slate-50 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              );
            })}

            <div className="border-t border-slate-100 pt-3 mt-3 space-y-2">
              {isAuthenticated ? (
                <Link
                  to={
                    user?.role === "ROLE_ADMIN"
                      ? "/admin/dashboard"
                      : user?.role === "ROLE_EMPLOYER"
                      ? "/employer/dashboard"
                      : "/jobs"
                  }
                  className="block w-full text-center px-4 py-2.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#0084FF] to-[#00D4D0] shadow-sm"
                  onClick={() => setMobileOpen(false)}
                >
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="block w-full text-center font-serif text-[15px] font-medium text-slate-900 px-4 py-2 rounded-[3px] border border-transparent transition-all hover:bg-[#00F0C0] hover:text-black hover:border-black hover:shadow-[3px_3px_0px_#000]"
                    onClick={() => setMobileOpen(false)}
                  >
                    Register
                  </Link>
                  <Link
                    to="/login"
                    className="block w-full text-center font-serif text-[15px] font-medium text-slate-900 px-4 py-2 rounded-[3px] border border-transparent transition-all hover:bg-[#00F0C0] hover:text-black hover:border-black hover:shadow-[3px_3px_0px_#000]"
                    onClick={() => setMobileOpen(false)}
                  >
                    Log in
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
