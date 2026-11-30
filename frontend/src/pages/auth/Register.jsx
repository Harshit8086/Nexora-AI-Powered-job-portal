import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../../validations/authSchemas";

import AuthLayout from "../../components/auth/AuthLayout";
import GoogleButton from "../../components/auth/GoogleButton";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { PasswordInput } from "../../components/ui/password-input";
import { Label } from "../../components/ui/label";
import {
  AlertCircle,
  Loader2,
  Mail,
  Lock,
  User,
  Briefcase,
  Users,
  ArrowRight,
} from "lucide-react";
import { registerUser } from "../../store/user/userThunk";
import { resetError } from "../../store/user/userAuth";
import { getRoleBasedRedirect } from "../../utils/roleRedirect";

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error, isAuthenticated, user } = useSelector(
    (state) => state.auth
  );

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "ROLE_JOB_SEEKER",
    },
  });

  const selectedRole = watch("role");

  // Redirect based on role if already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      const redirectPath = getRoleBasedRedirect(user.role);
      navigate(redirectPath, { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  // Clear error on unmount
  useEffect(() => {
    return () => {
      dispatch(resetError());
    };
  }, [dispatch]);

  const onSubmit = async (data) => {
    dispatch(registerUser(data));
  };

  return (
    <AuthLayout
      title="Create your account"
      description="Join thousands of job seekers & top employers on Nexora"
      footerText="Already have an account?"
      footerLink="/login"
      footerLinkText="Sign in"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 sm:space-y-3.5">
        {/* Error Alert */}
        {error && (
          <div className="flex items-center gap-2.5 p-3 bg-red-50 border border-red-200 rounded-xl animate-in slide-in-from-top-2">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                <AlertCircle className="h-4 w-4 text-red-600" />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-xs sm:text-sm font-bold text-red-900 leading-tight">
                Registration Failed
              </p>
              <p className="text-xs text-red-700 mt-0.5">{error}</p>
            </div>
          </div>
        )}

        {/* Full Name Field */}
        <div className="space-y-1">
          <Label
            htmlFor="fullName"
            className="text-xs font-bold text-slate-700"
          >
            Full name
          </Label>
          <div className="relative group">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#130F40] transition-colors">
              <User className="h-4 w-4" />
            </div>
            <Input
              id="fullName"
              type="text"
              placeholder="e.g. Rahul Sharma"
              {...register("fullName")}
              className={cn(
                "pl-10 h-10 rounded-xl transition-all border-slate-200 text-sm",
                errors.fullName
                  ? "border-red-300 focus-visible:ring-red-500"
                  : "focus-visible:ring-[#130F40] focus-visible:border-[#130F40]"
              )}
              disabled={isLoading}
            />
          </div>
          {errors.fullName && (
            <p className="text-xs text-red-600 flex items-center gap-1 mt-0.5">
              <AlertCircle className="h-3 w-3" />
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Email Field */}
        <div className="space-y-1">
          <Label
            htmlFor="email"
            className="text-xs font-bold text-slate-700"
          >
            Email address
          </Label>
          <div className="relative group">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#130F40] transition-colors">
              <Mail className="h-4 w-4" />
            </div>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              {...register("email")}
              className={cn(
                "pl-10 h-10 rounded-xl transition-all border-slate-200 text-sm",
                errors.email
                  ? "border-red-300 focus-visible:ring-red-500"
                  : "focus-visible:ring-[#130F40] focus-visible:border-[#130F40]"
              )}
              disabled={isLoading}
            />
          </div>
          {errors.email && (
            <p className="text-xs text-red-600 flex items-center gap-1 mt-0.5">
              <AlertCircle className="h-3 w-3" />
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-1">
          <Label
            htmlFor="password"
            className="text-xs font-bold text-slate-700"
          >
            Password
          </Label>
          <div className="relative group">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#130F40] transition-colors pointer-events-none z-10">
              <Lock className="h-4 w-4" />
            </div>
            <PasswordInput
              id="password"
              placeholder="Create a strong password"
              {...register("password")}
              className={cn(
                "pl-10 h-10 rounded-xl transition-all border-slate-200 text-sm",
                errors.password
                  ? "border-red-300 focus-visible:ring-red-500"
                  : "focus-visible:ring-[#130F40] focus-visible:border-[#130F40]"
              )}
              disabled={isLoading}
            />
          </div>
          {errors.password && (
            <p className="text-xs text-red-600 flex items-center gap-1 mt-0.5">
              <AlertCircle className="h-3 w-3" />
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Confirm Password Field */}
        <div className="space-y-1">
          <Label
            htmlFor="confirmPassword"
            className="text-xs font-bold text-slate-700"
          >
            Confirm password
          </Label>
          <div className="relative group">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#130F40] transition-colors pointer-events-none z-10">
              <Lock className="h-4 w-4" />
            </div>
            <PasswordInput
              id="confirmPassword"
              placeholder="Confirm your password"
              {...register("confirmPassword")}
              className={cn(
                "pl-10 h-10 rounded-xl transition-all border-slate-200 text-sm",
                errors.confirmPassword
                  ? "border-red-300 focus-visible:ring-red-500"
                  : "focus-visible:ring-[#130F40] focus-visible:border-[#130F40]"
              )}
              disabled={isLoading}
            />
          </div>
          {errors.confirmPassword && (
            <p className="text-xs text-red-600 flex items-center gap-1 mt-0.5">
              <AlertCircle className="h-3 w-3" />
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Role Selector */}
        <div className="space-y-1.5 pt-0.5">
          <Label className="text-xs font-bold text-slate-700">I am a</Label>
          <div className="grid grid-cols-2 gap-2.5">
            {/* Job Seeker Option */}
            <button
              type="button"
              onClick={() => setValue("role", "ROLE_JOB_SEEKER")}
              className={cn(
                "relative flex items-center gap-2.5 p-2.5 sm:p-3 rounded-xl border-2 transition-all duration-200 cursor-pointer text-left",
                selectedRole === "ROLE_JOB_SEEKER"
                  ? "border-[#130F40] bg-[#130F40]/[0.05] shadow-xs"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs"
              )}
              disabled={isLoading}
            >
              <div
                className={cn(
                  "w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                  selectedRole === "ROLE_JOB_SEEKER"
                    ? "bg-[#130F40]/10 text-[#130F40]"
                    : "bg-slate-100 text-slate-600"
                )}
              >
                <Users className="h-4 w-4" />
              </div>
              <div className="min-w-0 pr-3">
                <p
                  className={cn(
                    "text-xs sm:text-sm font-bold leading-tight truncate",
                    selectedRole === "ROLE_JOB_SEEKER"
                      ? "text-[#130F40]"
                      : "text-slate-700"
                  )}
                >
                  Job Seeker
                </p>
                <p className="text-[10px] text-slate-400 mt-0.5 truncate">
                  Find jobs
                </p>
              </div>
              {selectedRole === "ROLE_JOB_SEEKER" && (
                <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-[#130F40] flex items-center justify-center shadow-xs">
                  <svg
                    className="w-2.5 h-2.5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              )}
            </button>

            {/* Employer Option */}
            <button
              type="button"
              onClick={() => setValue("role", "ROLE_EMPLOYER")}
              className={cn(
                "relative flex items-center gap-2.5 p-2.5 sm:p-3 rounded-xl border-2 transition-all duration-200 cursor-pointer text-left",
                selectedRole === "ROLE_EMPLOYER"
                  ? "border-[#130F40] bg-[#130F40]/[0.05] shadow-xs"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs"
              )}
              disabled={isLoading}
            >
              <div
                className={cn(
                  "w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                  selectedRole === "ROLE_EMPLOYER"
                    ? "bg-[#130F40]/10 text-[#130F40]"
                    : "bg-slate-100 text-slate-600"
                )}
              >
                <Briefcase className="h-4 w-4" />
              </div>
              <div className="min-w-0 pr-3">
                <p
                  className={cn(
                    "text-xs sm:text-sm font-bold leading-tight truncate",
                    selectedRole === "ROLE_EMPLOYER"
                      ? "text-[#130F40]"
                      : "text-slate-700"
                  )}
                >
                  Employer
                </p>
                <p className="text-[10px] text-slate-400 mt-0.5 truncate">Hire talent</p>
              </div>
              {selectedRole === "ROLE_EMPLOYER" && (
                <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-[#130F40] flex items-center justify-center shadow-xs">
                  <svg
                    className="w-2.5 h-2.5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              )}
            </button>
          </div>
          {errors.role && (
            <p className="text-xs text-red-600 flex items-center gap-1 mt-0.5">
              <AlertCircle className="h-3 w-3" />
              {errors.role.message}
            </p>
          )}
        </div>

        {/* Create Account Button */}
        <Button
          type="submit"
          className="w-full h-10 sm:h-10.5 rounded-xl bg-[#130F40] hover:bg-[#1c165a] text-white font-bold shadow-md shadow-[#130F40]/25 hover:shadow-lg hover:shadow-[#130F40]/35 transition-all duration-200 group cursor-pointer text-sm"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Creating account...
            </>
          ) : (
            <>
              Create account
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </Button>

        {/* Divider */}
        <div className="relative my-3 sm:my-3.5">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-slate-200" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-white px-3 text-slate-500 font-medium">
              Or continue with
            </span>
          </div>
        </div>

        {/* Google Sign Up */}
        <GoogleButton>Sign up with Google</GoogleButton>

        {/* Additional Info */}
        <p className="text-[11px] text-center text-slate-500 pt-0.5 leading-relaxed">
          By creating an account, you agree to our{" "}
          <Link
            to="/terms"
            className="text-[#130F40] hover:text-[#1c165a] font-semibold underline underline-offset-2"
          >
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link
            to="/privacy"
            className="text-[#130F40] hover:text-[#1c165a] font-semibold underline underline-offset-2"
          >
            Privacy Policy
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

// Import cn helper
function cn(...inputs) {
  return inputs.filter(Boolean).join(" ");
}
