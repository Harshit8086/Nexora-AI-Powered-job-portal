package com.harshit.job.service;

import com.harshit.job.common.dto.response.JobPreferenceResponse;
import com.harshit.job.dto.request.UpdateJobPreferenceRequest;

public interface JobPreferenceService {

    JobPreferenceResponse getOrCreatePreference(Long candidateId);

    JobPreferenceResponse updatePreference(Long candidateId, UpdateJobPreferenceRequest req);
}
