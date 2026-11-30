import { createAsyncThunk } from "@reduxjs/toolkit"
import api from "../api"

// ── Fetch all settings ─────────────────────────────────────────────────────
export const fetchAllSettings = createAsyncThunk(
  "settings/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/api/settings")
      return data // flat Map: { platform_name: "Nexora", ... }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to load settings")
    }
  }
)

// ── Save settings (bulk update per tab) ───────────────────────────────────
export const saveSettings = createAsyncThunk(
  "settings/save",
  async (updates, { rejectWithValue }) => {
    try {
      const { data } = await api.put("/api/settings", updates)
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to save settings")
    }
  }
)

// ── Fetch public settings (platform name, etc.) ────────────────────────────
export const fetchPublicSettings = createAsyncThunk(
  "settings/fetchPublic",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/api/settings/public")
      return data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Failed to load public settings")
    }
  }
)
