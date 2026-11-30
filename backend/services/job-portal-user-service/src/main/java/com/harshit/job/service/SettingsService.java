package com.harshit.job.service;

import java.util.List;
import java.util.Map;

public interface SettingsService {

    Map<String, String> getAllSettings();

    Map<String, String> getSettingsByCategory(String category);

    Map<String, String> getPublicSettings();

    Map<String, String> updateSettings(Map<String, String> updates);

    void initializeDefaults();
}
