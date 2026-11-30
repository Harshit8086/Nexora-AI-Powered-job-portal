package com.harshit.job.service.impl;

import com.harshit.job.entity.PlatformSetting;
import com.harshit.job.repository.PlatformSettingRepository;
import com.harshit.job.service.SettingsService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class SettingsServiceImpl implements SettingsService {

    private final PlatformSettingRepository settingRepository;

    // Keys that are safe to expose publicly (non-admin endpoints)
    private static final Set<String> PUBLIC_KEYS = Set.of(
            "platform_name",
            "platform_description",
            "support_email",
            "primary_contact",
            "website_url",
            "default_timezone",
            "default_currency",
            "maintenance_mode"
    );

    // All default values organized by category
    private static final Map<String, String> DEFAULTS = new LinkedHashMap<>();
    private static final Map<String, String> KEY_CATEGORY = new HashMap<>();

    static {
        // ── General ────────────────────────────────────────────────────────────
        put("platform_name",         "Nexora",                                              "general");
        put("support_email",         "support@nexora.com",                                  "general");
        put("primary_contact",       "+91 98765 43210",                                     "general");
        put("website_url",           "https://nexora.com",                                  "general");
        put("platform_description",  "AI-powered job portal connecting employers with talent", "general");
        put("default_timezone",      "UTC+5:30 (IST)",                                      "general");
        put("default_currency",      "INR (₹)",                                             "general");
        put("maintenance_mode",      "false",                                                "general");

        // ── Feature Flags ──────────────────────────────────────────────────────
        put("feature_ai_screening",     "true",  "feature");
        put("feature_ai_matching",      "true",  "feature");
        put("feature_resume_parsing",   "true",  "feature");
        put("feature_google_oauth",     "true",  "feature");
        put("feature_email_notifications", "true", "feature");
        put("feature_subscription",     "true",  "feature");
        put("feature_job_expiry",       "true",  "feature");
        put("feature_public_profiles",  "false", "feature");
        put("feature_referral",         "false", "feature");

        // ── Email / SMTP ───────────────────────────────────────────────────────
        put("smtp_host",               "smtp.gmail.com",    "email");
        put("smtp_port",               "587",               "email");
        put("smtp_username",           "noreply@nexora.com","email");
        put("smtp_password",           "",                  "email");   // intentionally empty
        put("smtp_from_name",          "Nexora",            "email");
        put("smtp_ssl_enabled",        "true",              "email");
        put("email_tpl_welcome",             "true", "email");
        put("email_tpl_application_received","true", "email");
        put("email_tpl_application_status",  "true", "email");
        put("email_tpl_job_match",           "true", "email");
        put("email_tpl_password_reset",      "true", "email");
        put("email_tpl_interview_invite",    "true", "email");

        // ── Security ───────────────────────────────────────────────────────────
        put("security_2fa",                   "true",  "security");
        put("security_rate_limit",            "true",  "security");
        put("security_email_verify",          "true",  "security");
        put("security_strong_password",       "true",  "security");
        put("security_single_session",        "false", "security");
        put("security_jwt_expiry_hours",      "24",    "security");
        put("security_max_login_attempts",    "5",     "security");
        put("security_lockout_duration_min",  "30",    "security");
    }

    private static void put(String key, String value, String category) {
        DEFAULTS.put(key, value);
        KEY_CATEGORY.put(key, category);
    }

    // ── Public API ────────────────────────────────────────────────────────────

    @Override
    public Map<String, String> getAllSettings() {
        return settingRepository.findAll().stream()
                .collect(Collectors.toMap(
                        PlatformSetting::getSettingKey,
                        s -> s.getSettingValue() != null ? s.getSettingValue() : "",
                        (a, b) -> a,
                        LinkedHashMap::new
                ));
    }

    @Override
    public Map<String, String> getSettingsByCategory(String category) {
        return settingRepository.findByCategory(category).stream()
                .collect(Collectors.toMap(
                        PlatformSetting::getSettingKey,
                        s -> s.getSettingValue() != null ? s.getSettingValue() : ""
                ));
    }

    @Override
    public Map<String, String> getPublicSettings() {
        return settingRepository.findAll().stream()
                .filter(s -> PUBLIC_KEYS.contains(s.getSettingKey()))
                .collect(Collectors.toMap(
                        PlatformSetting::getSettingKey,
                        s -> s.getSettingValue() != null ? s.getSettingValue() : ""
                ));
    }

    @Override
    @Transactional
    public Map<String, String> updateSettings(Map<String, String> updates) {
        updates.forEach((key, value) -> {
            PlatformSetting setting = settingRepository.findById(key)
                    .orElse(PlatformSetting.builder()
                            .settingKey(key)
                            .category(KEY_CATEGORY.getOrDefault(key, "general"))
                            .build());
            setting.setSettingValue(value);
            settingRepository.save(setting);
        });
        log.info("Updated {} settings", updates.size());
        return getAllSettings();
    }

    @Override
    @Transactional
    public void initializeDefaults() {
        if (settingRepository.count() == 0) {
            log.info("Initializing platform settings with defaults...");
            DEFAULTS.forEach((key, value) -> {
                PlatformSetting setting = PlatformSetting.builder()
                        .settingKey(key)
                        .settingValue(value)
                        .category(KEY_CATEGORY.get(key))
                        .build();
                settingRepository.save(setting);
            });
            log.info("Platform settings initialized with {} default values", DEFAULTS.size());
        } else {
            log.info("Platform settings already exist, skipping initialization");
        }
    }
}
