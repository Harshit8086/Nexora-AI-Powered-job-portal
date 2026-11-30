import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Shield, Lock, RefreshCw, AlertTriangle, KeyRound, Save, Loader2, CheckCircle } from "lucide-react"
import { saveSettings } from "@/store/settings/settingsThunk"
import { updateLocalSetting, clearSaveStatus } from "@/store/settings/settingsSlice"

const AUTH_POLICIES = [
  { id: "security_2fa",             label: "Two-Factor Authentication",    desc: "Require 2FA for all admin accounts" },
  { id: "security_rate_limit",      label: "Login Rate Limiting",          desc: "Lock accounts after too many failed attempts" },
  { id: "security_email_verify",    label: "Email Verification Required",  desc: "New users must verify email before accessing the platform" },
  { id: "security_strong_password", label: "Strong Password Policy",       desc: "Require minimum 8 chars with uppercase, number, and symbol" },
  { id: "security_single_session",  label: "Single Session Per User",      desc: "Invalidate previous sessions on new login" },
]

export default function SecuritySettings() {
  const dispatch = useDispatch()
  const { data, saving, saveSuccess, error } = useSelector((s) => s.settings)

  const [form, setForm] = useState({
    security_jwt_expiry_hours:     "24",
    security_max_login_attempts:   "5",
    security_lockout_duration_min: "30",
  })

  // Sync number inputs from Redux
  useEffect(() => {
    if (Object.keys(data).length > 0) {
      setForm({
        security_jwt_expiry_hours:     data.security_jwt_expiry_hours     || "24",
        security_max_login_attempts:   data.security_max_login_attempts   || "5",
        security_lockout_duration_min: data.security_lockout_duration_min || "30",
      })
    }
  }, [data])

  // Auto-clear success toast
  useEffect(() => {
    if (saveSuccess) {
      const t = setTimeout(() => dispatch(clearSaveStatus()), 3000)
      return () => clearTimeout(t)
    }
  }, [saveSuccess, dispatch])

  const handleChange = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const handlePolicyToggle = (key, checked) => {
    dispatch(updateLocalSetting({ key, value: checked ? "true" : "false" }))
  }

  const handleSave = () => {
    // Merge policy toggles + number fields
    const policyUpdates = AUTH_POLICIES.reduce((acc, p) => {
      acc[p.id] = data[p.id] || "false"
      return acc
    }, {})
    dispatch(saveSettings({ ...policyUpdates, ...form }))
  }

  return (
    <div className="space-y-6">

      {/* Success / Error toast */}
      {saveSuccess && (
        <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-sm text-emerald-700 font-medium">
          <CheckCircle className="h-4 w-4 shrink-0" />
          Security settings saved!
        </div>
      )}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Auth Policies */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Shield className="h-4 w-4 text-slate-500" />
            Authentication Policies
          </CardTitle>
          <CardDescription className="text-sm">
            Configure login and account security policies
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-slate-100">
            {AUTH_POLICIES.map((policy) => (
              <div
                key={policy.id}
                className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors"
              >
                <div className="flex-1 pr-8">
                  <p className="text-sm font-semibold text-slate-900">{policy.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{policy.desc}</p>
                </div>
                <Switch
                  checked={data[policy.id] === "true"}
                  onCheckedChange={(checked) => handlePolicyToggle(policy.id, checked)}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Token & Session */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Lock className="h-4 w-4 text-slate-500" />
            Token &amp; Session Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-slate-700">JWT Expiry (hours)</Label>
              <Input
                type="number"
                min={1}
                value={form.security_jwt_expiry_hours}
                onChange={(e) => handleChange("security_jwt_expiry_hours", e.target.value)}
                className="h-9 border-slate-200"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-slate-700">Max Login Attempts</Label>
              <Input
                type="number"
                min={3}
                value={form.security_max_login_attempts}
                onChange={(e) => handleChange("security_max_login_attempts", e.target.value)}
                className="h-9 border-slate-200"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-slate-700">Lockout Duration (min)</Label>
              <Input
                type="number"
                min={5}
                value={form.security_lockout_duration_min}
                onChange={(e) => handleChange("security_lockout_duration_min", e.target.value)}
                className="h-9 border-slate-200"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-0 shadow-sm border-l-4 border-l-red-400">
        <CardHeader>
          <CardTitle className="text-base font-semibold flex items-center gap-2 text-red-700">
            <AlertTriangle className="h-4 w-4" />
            Danger Zone
          </CardTitle>
          <CardDescription className="text-sm text-red-600/80">
            These actions are irreversible. Proceed with extreme caution.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl border border-red-100">
            <div>
              <p className="text-sm font-semibold text-red-900">Invalidate All Sessions</p>
              <p className="text-xs text-red-600 mt-0.5">Force all users to re-authenticate immediately</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="border-red-300 text-red-700 hover:bg-red-100 gap-1.5 shrink-0 h-8 text-xs"
              onClick={() => alert("Feature coming soon: will call /api/settings/security/invalidate-sessions")}
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Force Logout All
            </Button>
          </div>
          <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl border border-red-100">
            <div>
              <p className="text-sm font-semibold text-red-900">Rotate JWT Secret</p>
              <p className="text-xs text-red-600 mt-0.5">All existing tokens will be invalidated instantly</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="border-red-300 text-red-700 hover:bg-red-100 gap-1.5 shrink-0 h-8 text-xs"
              onClick={() => alert("Feature coming soon: will call /api/settings/security/rotate-jwt")}
            >
              <KeyRound className="h-3.5 w-3.5" />
              Rotate Secret
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button variant="outline" className="border-slate-200 text-slate-600" disabled={saving}>
          Cancel
        </Button>
        <Button className="bg-red-600 hover:bg-red-700 gap-2" onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </div>
  )
}
