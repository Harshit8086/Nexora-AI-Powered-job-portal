package com.harshit.job.repository;

import com.harshit.job.common.domain.UserRole;
import com.harshit.job.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserRepository extends JpaRepository<User, Long> {

    User findByEmail(String email);

    List<User> findByRole(UserRole role);

    boolean existsByEmail(String email);
}
