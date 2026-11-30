import { createSlice } from "@reduxjs/toolkit"
import { fetchAllSettings, saveSettings, fetchPublicSettings } from "./settingsThunk"

const initialState = {
  data: {},          // flat key-value: { platform_name: "Nexora", ... }
  loading: false,
  saving: false,
  saveSuccess: false,
  error: null,
}

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    // Optimistically update a single key locally (for Switch toggles)
    updateLocalSetting: (state, action) => {
      const { key, value } = action.payload
      state.data[key] = value
    },
    clearSaveStatus: (state) => {
      state.saveSuccess = false
      state.error = null
    },
  },
  extraReducers: (builder) => {
    // ── fetchAllSettings ──────────────────────────────────────────────────
    builder
      .addCase(fetchAllSettings.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAllSettings.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload
      })
      .addCase(fetchAllSettings.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

    // ── saveSettings ──────────────────────────────────────────────────────
    builder
      .addCase(saveSettings.pending, (state) => {
        state.saving = true
        state.saveSuccess = false
        state.error = null
      })
      .addCase(saveSettings.fulfilled, (state, action) => {
        state.saving = false
        state.saveSuccess = true
        state.data = action.payload  // server returns updated full settings
      })
      .addCase(saveSettings.rejected, (state, action) => {
        state.saving = false
        state.error = action.payload
      })

    // ── fetchPublicSettings ───────────────────────────────────────────────
    builder
      .addCase(fetchPublicSettings.fulfilled, (state, action) => {
        state.data = { ...state.data, ...action.payload }
      })
  },
})

export const { updateLocalSetting, clearSaveStatus } = settingsSlice.actions
export default settingsSlice.reducer
