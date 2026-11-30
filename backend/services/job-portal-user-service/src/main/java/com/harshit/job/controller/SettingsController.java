package com.harshit.job.controller;

import com.harshit.job.service.SettingsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/settings")
@RequiredArgsConstructor
public class SettingsController {

    private final SettingsService settingsService;

    // ── Public (no auth needed) ────────────────────────────────────────────────

    /**
     * Returns only non-sensitive settings like platform_name, support_email etc.
     * Used by frontend header / footer / maintenance page.
     */
    @GetMapping("/public")
    public ResponseEntity<Map<String, String>> getPublicSettings() {
        return ResponseEntity.ok(settingsService.getPublicSettings());
    }

    // ── Admin ──────────────────────────────────────────────────────────────────

    /**
     * Returns ALL settings as a flat key-value map.
     * Frontend loads this once when admin opens Settings page.
     */
    @GetMapping
    public ResponseEntity<Map<String, String>> getAllSettings() {
        return ResponseEntity.ok(settingsService.getAllSettings());
    }

    /**
     * Returns settings filtered by category.
     * category = general | feature | email | security
     */
    @GetMapping("/category/{category}")
    public ResponseEntity<Map<String, String>> getSettingsByCategory(
            @PathVariable String category) {
        return ResponseEntity.ok(settingsService.getSettingsByCategory(category));
    }

    /**
     * Bulk update: accepts a flat Map<String, String> of key-value pairs.
     * Frontend sends only the changed tab's settings on "Save Changes".
     */
    @PutMapping
    public ResponseEntity<Map<String, String>> updateSettings(
            @RequestBody Map<String, String> updates) {
        return ResponseEntity.ok(settingsService.updateSettings(updates));
    }
}
