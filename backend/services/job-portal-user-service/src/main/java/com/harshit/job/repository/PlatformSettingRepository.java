package com.harshit.job.repository;

import com.harshit.job.entity.PlatformSetting;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PlatformSettingRepository extends JpaRepository<PlatformSetting, String> {

    List<PlatformSetting> findByCategory(String category);
}
