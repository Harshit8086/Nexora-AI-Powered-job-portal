package com.harshit.job.config;

import com.harshit.job.common.domain.UserRole;
import com.harshit.job.entity.User;
import com.harshit.job.repository.UserRepository;
import com.harshit.job.service.SettingsService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializationComponent implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final SettingsService settingsService;

    @Override
    public void run(String... args) {
        initializeAdminUser();
        settingsService.initializeDefaults();
    }

    private void initializeAdminUser() {
        String adminEmail = "codewithharshit@gmail.com";

        if (!userRepository.existsByEmail(adminEmail)) {
            log.info("Creating default admin user...");
            User admin = new User();
            admin.setFullName("Admin");
            admin.setEmail(adminEmail);
            admin.setPassword(passwordEncoder.encode("codewithharshit"));
            admin.setRole(UserRole.ROLE_ADMIN);
            admin.setVerified(true);
            userRepository.save(admin);
            log.info("Default admin user created.");
        }
    }
}
