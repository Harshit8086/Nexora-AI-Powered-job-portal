import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Mail, Send, Save, CheckCircle, Loader2 } from "lucide-react"
import { saveSettings } from "@/store/settings/settingsThunk"
import { updateLocalSetting, clearSaveStatus } from "@/store/settings/settingsSlice"

const EMAIL_TEMPLATES = [
  { id: "email_tpl_welcome",              label: "Welcome Email" },
  { id: "email_tpl_application_received", label: "Application Received" },
  { id: "email_tpl_application_status",   label: "Application Status Update" },
  { id: "email_tpl_job_match",            label: "New Job Match" },
  { id: "email_tpl_password_reset",       label: "Password Reset" },
  { id: "email_tpl_interview_invite",     label: "Interview Invitation" },
]

export default function EmailSettings() {
  const dispatch = useDispatch()
  const { data, saving, saveSuccess, error } = useSelector((s) => s.settings)

  const [form, setForm] = useState({
    smtp_host: "",
    smtp_port: "",
    smtp_username: "",
    smtp_password: "",
    smtp_from_name: "",
    smtp_ssl_enabled: "true",
  })

  // Sync local form when Redux data loads
  useEffect(() => {
    if (Object.keys(data).length > 0) {
      setForm({
        smtp_host:        data.smtp_host        || "",
        smtp_port:        data.smtp_port        || "587",
        smtp_username:    data.smtp_username    || "",
        smtp_password:    data.smtp_password    || "",
        smtp_from_name:   data.smtp_from_name   || "",
        smtp_ssl_enabled: data.smtp_ssl_enabled || "true",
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

  const handleTemplateToggle = (key, checked) => {
    dispatch(updateLocalSetting({ key, value: checked ? "true" : "false" }))
  }

  const handleSave = () => {
    // Merge SMTP form + template toggles
    const templateUpdates = EMAIL_TEMPLATES.reduce((acc, t) => {
      acc[t.id] = data[t.id] || "true"
      return acc
    }, {})
    dispatch(saveSettings({ ...form, ...templateUpdates }))
  }

  return (
    <div className="space-y-6">

      {/* Success / Error toast */}
      {saveSuccess && (
        <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-sm text-emerald-700 font-medium">
          <CheckCircle className="h-4 w-4 shrink-0" />
          Email settings saved!
        </div>
      )}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {error}
        </div>
      )}

      {/* SMTP Config */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Mail className="h-4 w-4 text-slate-500" />
            SMTP Configuration
          </CardTitle>
          <CardDescription className="text-sm">
            Configure your email server to send platform notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-slate-700">SMTP Host</Label>
              <Input
                value={form.smtp_host}
                onChange={(e) => handleChange("smtp_host", e.target.value)}
                className="h-9 border-slate-200 focus-visible:ring-slate-300"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-slate-700">SMTP Port</Label>
              <Input
                value={form.smtp_port}
                onChange={(e) => handleChange("smtp_port", e.target.value)}
                className="h-9 border-slate-200 focus-visible:ring-slate-300"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-slate-700">Username / Email</Label>
              <Input
                value={form.smtp_username}
                onChange={(e) => handleChange("smtp_username", e.target.value)}
                className="h-9 border-slate-200 focus-visible:ring-slate-300"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-slate-700">App Password</Label>
              <Input
                type="password"
                value={form.smtp_password}
                onChange={(e) => handleChange("smtp_password", e.target.value)}
                className="h-9 border-slate-200 focus-visible:ring-slate-300"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-slate-700">From Name</Label>
              <Input
                value={form.smtp_from_name}
                onChange={(e) => handleChange("smtp_from_name", e.target.value)}
                className="h-9 border-slate-200 focus-visible:ring-slate-300"
              />
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
            <div>
              <p className="text-sm font-semibold text-slate-900">Enable SSL/TLS</p>
              <p className="text-xs text-slate-500 mt-0.5">Use encrypted connection for SMTP</p>
            </div>
            <Switch
              checked={form.smtp_ssl_enabled === "true"}
              onCheckedChange={(checked) => handleChange("smtp_ssl_enabled", checked ? "true" : "false")}
            />
          </div>

          {/* Test email banner */}
          <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-xl border border-emerald-200">
            <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0" />
            <p className="text-sm text-emerald-700 font-medium flex-1">
              Save settings first, then test SMTP connection
            </p>
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 border-emerald-300 text-emerald-700 hover:bg-emerald-100 h-8 text-xs"
              disabled
            >
              <Send className="h-3 w-3" />
              Send Test
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Email Templates */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Email Templates</CardTitle>
          <CardDescription className="text-sm">
            Control which automated emails are sent to users
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-slate-100">
            {EMAIL_TEMPLATES.map((tmpl) => (
              <div
                key={tmpl.id}
                className="flex items-center justify-between px-6 py-3.5 hover:bg-slate-50/50 transition-colors"
              >
                <p className="text-sm font-medium text-slate-700">{tmpl.label}</p>
                <Switch
                  checked={data[tmpl.id] === "true"}
                  onCheckedChange={(checked) => handleTemplateToggle(tmpl.id, checked)}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button variant="outline" className="border-slate-200 text-slate-600" disabled={saving}>
          Cancel
        </Button>
        <Button className="bg-red-600 hover:bg-red-700 gap-2" onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {saving ? "Saving..." : "Save Configuration"}
        </Button>
      </div>
    </div>
  )
}
