package com.harshit.job.service;

import com.harshit.job.common.dto.response.EducationResponse;
import com.harshit.job.common.exception.ResourceNotFoundException;
import com.harshit.job.dto.request.AddEducationRequest;

import java.util.List;

public interface EducationService {

    EducationResponse addEducation(Long resumeId, Long candidateId, AddEducationRequest req)
            throws ResourceNotFoundException;

    List<EducationResponse> getEducations(Long resumeId) throws ResourceNotFoundException;

    EducationResponse updateEducation(Long educationId, Long resumeId, Long candidateId,
            AddEducationRequest req) throws ResourceNotFoundException;

    void deleteEducation(Long educationId, Long resumeId, Long candidateId)
            throws ResourceNotFoundException;
}
