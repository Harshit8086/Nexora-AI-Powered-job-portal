package com.harshit.job.service;

import com.harshit.job.common.dto.response.JobAlertResponse;
import com.harshit.job.common.exception.ResourceNotFoundException;
import com.harshit.job.dto.request.CreateJobAlertRequest;
import com.harshit.job.dto.request.UpdateJobAlertRequest;

import java.util.List;

public interface JobAlertService {

    JobAlertResponse createAlert(Long candidateId, CreateJobAlertRequest req);

    JobAlertResponse getAlertById(Long alertId, Long candidateId) throws ResourceNotFoundException;

    List<JobAlertResponse> getMyAlerts(Long candidateId);

    JobAlertResponse updateAlert(Long alertId, Long candidateId, UpdateJobAlertRequest req)
            throws ResourceNotFoundException;

    void deleteAlert(Long alertId, Long candidateId) throws ResourceNotFoundException;

    JobAlertResponse toggleAlert(Long alertId, Long candidateId) throws ResourceNotFoundException;
}
