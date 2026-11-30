package com.harshit.job.service;

import com.harshit.job.common.dto.response.AuthResponse;
import com.harshit.job.common.exception.UserException;
import com.harshit.job.dto.request.SignupRequest;
import com.harshit.job.common.dto.request.LoginRequest;

public interface AuthService {

    AuthResponse signup(SignupRequest req) throws UserException;

    AuthResponse login(LoginRequest req) throws UserException;
}
