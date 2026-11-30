import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Zap, Save, Loader2, CheckCircle } from "lucide-react"
import { saveSettings } from "@/store/settings/settingsThunk"
import { updateLocalSetting, clearSaveStatus } from "@/store/settings/settingsSlice"

const FEATURES = [
  { id: "feature_ai_screening",      label: "AI Resume Screening",        desc: "Automatically screen and rank candidates using AI models",                badge: "AI",      badgeColor: "bg-violet-100 text-violet-700" },
  { id: "feature_ai_matching",       label: "AI Job Matching",             desc: "Match job seekers with relevant jobs using machine learning",             badge: "AI",      badgeColor: "bg-violet-100 text-violet-700" },
  { id: "feature_resume_parsing",    label: "Resume Parsing",              desc: "Automatically extract structured data from uploaded resumes",             badge: null,      badgeColor: null },
  { id: "feature_google_oauth",      label: "Google OAuth Login",          desc: "Allow users to register and sign in with their Google account",          badge: null,      badgeColor: null },
  { id: "feature_email_notifications", label: "Email Notifications",       desc: "Send automated emails for applications, matches, and status updates",    badge: null,      badgeColor: null },
  { id: "feature_subscription",      label: "Subscription Plans",          desc: "Enable paid subscription tiers for employer accounts",                   badge: "Revenue", badgeColor: "bg-emerald-100 text-emerald-700" },
  { id: "feature_job_expiry",        label: "Automatic Job Expiry",        desc: "Automatically expire job listings after the configured duration",        badge: null,      badgeColor: null },
  { id: "feature_public_profiles",   label: "Public Candidate Profiles",   desc: "Allow employers to browse and contact candidates directly",              badge: "Beta",    badgeColor: "bg-blue-100 text-blue-700" },
  { id: "feature_referral",          label: "Referral Program",            desc: "Reward users who refer new employers or job seekers",                    badge: "Beta",    badgeColor: "bg-blue-100 text-blue-700" },
]

export default function FeatureToggles() {
  const dispatch = useDispatch()
  const { data, saving, saveSuccess, error } = useSelector((s) => s.settings)

  // Auto-clear success toast
  useEffect(() => {
    if (saveSuccess) {
      const t = setTimeout(() => dispatch(clearSaveStatus()), 3000)
      return () => clearTimeout(t)
    }
  }, [saveSuccess, dispatch])

  const handleToggle = (key, checked) => {
    // Optimistic local update (feels instant)
    dispatch(updateLocalSetting({ key, value: checked ? "true" : "false" }))
  }

  const handleSave = () => {
    const featureUpdates = FEATURES.reduce((acc, f) => {
      acc[f.id] = data[f.id] || "false"
      return acc
    }, {})
    dispatch(saveSettings(featureUpdates))
  }

  const handleReset = () => {
    // Reset all to defaults
    const defaults = { feature_ai_screening: "true", feature_ai_matching: "true", feature_resume_parsing: "true", feature_google_oauth: "true", feature_email_notifications: "true", feature_subscription: "true", feature_job_expiry: "true", feature_public_profiles: "false", feature_referral: "false" }
    Object.entries(defaults).forEach(([key, value]) => dispatch(updateLocalSetting({ key, value })))
  }

  return (
    <div className="space-y-6">

      {/* Success / Error toast */}
      {saveSuccess && (
        <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-sm text-emerald-700 font-medium">
          <CheckCircle className="h-4 w-4 shrink-0" />
          Feature settings saved!
        </div>
      )}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {error}
        </div>
      )}

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Zap className="h-4 w-4 text-slate-500" />
            Feature Flags
          </CardTitle>
          <CardDescription className="text-sm">
            Enable or disable platform features without redeploying
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-slate-100">
            {FEATURES.map((feature) => (
              <div
                key={feature.id}
                className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors"
              >
                <div className="flex-1 pr-8">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-slate-900">{feature.label}</p>
                    {feature.badge && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${feature.badgeColor}`}>
                        {feature.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{feature.desc}</p>
                </div>
                <Switch
                  checked={data[feature.id] === "true"}
                  onCheckedChange={(checked) => handleToggle(feature.id, checked)}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button variant="outline" className="border-slate-200 text-slate-600" onClick={handleReset} disabled={saving}>
          Reset to Defaults
        </Button>
        <Button className="bg-red-600 hover:bg-red-700 gap-2" onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </div>
  )
}
