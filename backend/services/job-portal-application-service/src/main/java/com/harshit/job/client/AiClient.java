package com.harshit.job.client;

import com.harshit.job.common.dto.response.ApiResponse;
import com.harshit.job.dto.request.ScreeningScoreRequest;
import com.harshit.job.dto.response.ScreeningScoreResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "job-portal-ai-service")
public interface AiClient {

    @PostMapping("/api/ai/application/screening-score")
    ApiResponse<ScreeningScoreResponse> scoreCandidate(@RequestBody ScreeningScoreRequest request);
}
