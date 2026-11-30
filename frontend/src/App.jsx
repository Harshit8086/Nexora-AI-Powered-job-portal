import { lazy, Suspense, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "sonner";
import { useDispatch } from "react-redux";
import { fetchCurrentUser } from "./store/user/userThunk";

// Auth Components & Layouts (eagerly loaded)
import AppBootstrap from "./components/auth/AppBootstrap";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import RoleBasedRoute from "./components/auth/RoleBasedRoute";
import UserLayout from "./components/user/layout/UserLayout";
import DashboardLayout from "./components/employer/layout/DashboardLayout";
import AdminLayout from "./components/admin/layout/AdminLayout";

// Public Pages (lazy)
const LandingPage    = lazy(() => import("./pages/LandingPage"));
const Login          = lazy(() => import("./pages/auth/Login"));
const Register       = lazy(() => import("./pages/auth/Register"));
const ForgotPassword = lazy(() => import("./pages/auth/ForgotPassword"));

// User/Job Seeker Pages (lazy)
const JobsPage         = lazy(() => import("./pages/user/Jobs"));
const JobDetails       = lazy(() => import("./pages/user/JobDetails"));
const ApplyJob         = lazy(() => import("./pages/user/ApplyJob"));
const UserApplications = lazy(() => import("./pages/user/Applications"));
const Profile          = lazy(() => import("./pages/user/Profile"));
const Resumes          = lazy(() => import("./pages/user/Resumes"));
const ResumeEdit       = lazy(() => import("./pages/user/ResumeEdit"));
const ResumeView       = lazy(() => import("./pages/user/ResumeView"));
const SavedJobs        = lazy(() => import("./pages/user/SavedJobs"));
const AITools          = lazy(() => import("./pages/user/AITools"));
const AIMatch          = lazy(() => import("./pages/user/AIMatch"));
const UserSettings     = lazy(() => import("./pages/user/Settings"));

// Employer Pages (lazy)
const Dashboard                = lazy(() => import("./pages/employer/Dashboard"));
const EmployerJobs             = lazy(() => import("./pages/employer/Jobs"));
const CreateJob                = lazy(() => import("./pages/employer/CreateJob"));
const EditJob                  = lazy(() => import("./pages/employer/EditJob"));
const Applications             = lazy(() => import("./pages/employer/Applications"));
const ApplicationDetail        = lazy(() => import("./pages/employer/Applications/ApplicationDetail"));
const ApplicationScreeningPage = lazy(() => import("./pages/employer/ApplicationScreeningPage"));
const Candidates               = lazy(() => import("./pages/employer/Candidates"));
const AIScreening              = lazy(() => import("./pages/employer/AiScreening/AIScreening"));
const Messages                 = lazy(() => import("./pages/employer/Messages"));
const CompanyProfile           = lazy(() => import("./pages/employer/CompanyProfile"));
const BillingOverview          = lazy(() => import("./pages/employer/billing/BillingOverview"));
const Plans                    = lazy(() => import("./pages/employer/billing/Plans"));
const PaymentDetails           = lazy(() => import("./pages/employer/billing/PaymentDetails"));
const Invoices                 = lazy(() => import("./pages/employer/billing/Invoices"));
const Settings                 = lazy(() => import("./pages/employer/Settings"));

// Admin Pages (lazy)
const AdminDashboard     = lazy(() => import("./pages/admin/Dashboard"));
const AdminUsers         = lazy(() => import("./pages/admin/Users"));
const AdminJobs          = lazy(() => import("./pages/admin/Jobs"));
const AdminCompanies     = lazy(() => import("./pages/admin/Companies"));
const AdminJobMeta       = lazy(() => import("./pages/admin/JobMeta"));
const AdminSubscriptions = lazy(() => import("./pages/admin/Subscriptions"));
const AdminSettings      = lazy(() => import("./pages/admin/Settings"));

function PageLoader() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
      <div className="h-8 w-8 rounded-full border-3 border-violet-200 border-t-violet-600 animate-spin" />
      <span className="text-xs font-medium text-slate-400">Loading...</span>
    </div>
  );
}

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    if (accessToken) {
      dispatch(fetchCurrentUser());
    }
  }, []);

  return (
    <Router>
      <AppBootstrap>
        <Toaster position="top-right" richColors />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Public Routes - Accessible to everyone */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* Job Seeker Routes - Protected and Role-Based */}
            <Route element={<ProtectedRoute />}>
              <Route
                element={<RoleBasedRoute allowedRoles={["ROLE_JOB_SEEKER"]} />}
              >
                {/* Full-page routes without UserLayout (own top bars) */}
                <Route path="/resumes/:id/edit" element={<ResumeEdit />} />
                <Route path="/resumes/:id/view" element={<ResumeView />} />

                {/* Standard layout routes */}
                <Route element={<UserLayout />}>
                  <Route path="/jobs" element={<JobsPage />} />
                  <Route path="/jobs/:id" element={<JobDetails />} />
                  <Route path="/apply/:id" element={<ApplyJob />} />
                  <Route path="/applications" element={<UserApplications />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/resumes" element={<Resumes />} />
                  <Route path="/saved-jobs" element={<SavedJobs />} />
                  <Route path="/ai-tools" element={<AITools />} />
                  <Route path="/ai-match" element={<AIMatch />} />
                  <Route path="/settings" element={<UserSettings />} />
                </Route>
              </Route>
            </Route>

            {/* Employer Routes - Protected and Role-Based */}
            <Route element={<ProtectedRoute />}>
              <Route element={<RoleBasedRoute allowedRoles={["ROLE_EMPLOYER"]} />}>
                <Route path="/employer" element={<DashboardLayout />}>
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="jobs" element={<EmployerJobs />} />
                  <Route path="jobs/create" element={<CreateJob />} />
                  <Route path="jobs/:id/edit" element={<EditJob />} />
                  <Route path="applications" element={<Applications />} />
                  <Route path="applications/:id" element={<ApplicationDetail />} />
                  <Route path="applications/:id/screening" element={<ApplicationScreeningPage />} />
                  <Route path="candidates" element={<Candidates />} />
                  <Route path="ai-screening" element={<AIScreening />} />
                  <Route path="messages" element={<Messages />} />
                  <Route path="company" element={<CompanyProfile />} />
                  <Route path="billing" element={<BillingOverview />} />
                  <Route path="billing/plans" element={<Plans />} />
                  <Route path="billing/payment" element={<PaymentDetails />} />
                  <Route path="billing/invoices" element={<Invoices />} />
                  <Route path="settings" element={<Settings />} />
                </Route>
              </Route>
            </Route>

            {/* Admin Routes - Protected and Role-Based */}
            <Route element={<ProtectedRoute />}>
              <Route element={<RoleBasedRoute allowedRoles={["ROLE_ADMIN"]} />}>
                <Route path="/admin" element={<AdminLayout />}>
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="users" element={<AdminUsers />} />
                  <Route path="jobs" element={<AdminJobs />} />
                  <Route path="companies" element={<AdminCompanies />} />
                  <Route path="job-meta" element={<AdminJobMeta />} />
                  <Route path="subscriptions" element={<AdminSubscriptions />} />
                  <Route path="settings" element={<AdminSettings />} />
                </Route>
              </Route>
            </Route>

            {/* Catch-all Route - Redirect to login */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </Suspense>
      </AppBootstrap>
    </Router>
  );
}

export default App;
