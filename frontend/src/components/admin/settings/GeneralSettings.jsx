import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Globe, AlertTriangle, Save, Loader2, CheckCircle } from "lucide-react"
import { saveSettings } from "@/store/settings/settingsThunk"
import { clearSaveStatus } from "@/store/settings/settingsSlice"

export default function GeneralSettings() {
  const dispatch = useDispatch()
  const { data, saving, saveSuccess, error } = useSelector((s) => s.settings)

  // Local form state — initialized from Redux
  const [form, setForm] = useState({
    platform_name: "",
    support_email: "",
    primary_contact: "",
    website_url: "",
    platform_description: "",
    default_timezone: "",
    default_currency: "",
    maintenance_mode: "false",
  })

  // Sync local form when Redux data loads
  useEffect(() => {
    if (Object.keys(data).length > 0) {
      setForm({
        platform_name:        data.platform_name        || "",
        support_email:        data.support_email        || "",
        primary_contact:      data.primary_contact      || "",
        website_url:          data.website_url          || "",
        platform_description: data.platform_description || "",
        default_timezone:     data.default_timezone     || "",
        default_currency:     data.default_currency     || "",
        maintenance_mode:     data.maintenance_mode     || "false",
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

  const handleSave = () => dispatch(saveSettings(form))

  const handleReset = () => {
    setForm({
      platform_name:        data.platform_name        || "",
      support_email:        data.support_email        || "",
      primary_contact:      data.primary_contact      || "",
      website_url:          data.website_url          || "",
      platform_description: data.platform_description || "",
      default_timezone:     data.default_timezone     || "",
      default_currency:     data.default_currency     || "",
      maintenance_mode:     data.maintenance_mode     || "false",
    })
  }

  return (
    <div className="space-y-6">

      {/* Success / Error toast */}
      {saveSuccess && (
        <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-sm text-emerald-700 font-medium">
          <CheckCircle className="h-4 w-4 shrink-0" />
          Settings saved successfully!
        </div>
      )}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Platform Info */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Globe className="h-4 w-4 text-slate-500" />
            Platform Information
          </CardTitle>
          <CardDescription className="text-sm">
            Basic details about your job portal platform
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-slate-700">Platform Name</Label>
              <Input
                value={form.platform_name}
                onChange={(e) => handleChange("platform_name", e.target.value)}
                className="h-9 border-slate-200 focus-visible:ring-slate-300"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-slate-700">Support Email</Label>
              <Input
                value={form.support_email}
                onChange={(e) => handleChange("support_email", e.target.value)}
                className="h-9 border-slate-200 focus-visible:ring-slate-300"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-slate-700">Primary Contact</Label>
              <Input
                value={form.primary_contact}
                onChange={(e) => handleChange("primary_contact", e.target.value)}
                className="h-9 border-slate-200 focus-visible:ring-slate-300"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-slate-700">Website URL</Label>
              <Input
                value={form.website_url}
                onChange={(e) => handleChange("website_url", e.target.value)}
                className="h-9 border-slate-200 focus-visible:ring-slate-300"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-slate-700">Platform Description</Label>
            <Textarea
              value={form.platform_description}
              onChange={(e) => handleChange("platform_description", e.target.value)}
              className="resize-none h-20 text-sm border-slate-200 focus-visible:ring-slate-300"
            />
          </div>
        </CardContent>
      </Card>

      {/* Maintenance Mode */}
      <Card className="border-0 shadow-sm border-l-4 border-l-amber-400">
        <CardHeader>
          <CardTitle className="text-base font-semibold flex items-center gap-2 text-amber-700">
            <AlertTriangle className="h-4 w-4" />
            Maintenance Mode
          </CardTitle>
          <CardDescription className="text-sm">
            When enabled, the platform will show a maintenance page to regular users. Only admins
            can access the system.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 bg-amber-50 rounded-xl">
            <div>
              <p className="text-sm font-semibold text-slate-900">Enable Maintenance Mode</p>
              <p className="text-xs text-slate-500 mt-0.5">
                Redirects all non-admin traffic to a maintenance page
              </p>
            </div>
            <Switch
              checked={form.maintenance_mode === "true"}
              onCheckedChange={(checked) =>
                handleChange("maintenance_mode", checked ? "true" : "false")
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* Regional */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Regional Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-slate-700">Default Timezone</Label>
              <Input
                value={form.default_timezone}
                onChange={(e) => handleChange("default_timezone", e.target.value)}
                className="h-9 border-slate-200"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-slate-700">Default Currency</Label>
              <Input
                value={form.default_currency}
                onChange={(e) => handleChange("default_currency", e.target.value)}
                className="h-9 border-slate-200"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex justify-end gap-3">
        <Button variant="outline" className="border-slate-200 text-slate-600" onClick={handleReset} disabled={saving}>
          Reset
        </Button>
        <Button className="bg-red-600 hover:bg-red-700 gap-2" onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </div>
  )
}
