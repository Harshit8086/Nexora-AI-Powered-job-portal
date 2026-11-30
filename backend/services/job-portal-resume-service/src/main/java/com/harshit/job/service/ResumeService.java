package com.harshit.job.service;

import com.harshit.job.common.exception.ResourceNotFoundException;
import com.harshit.job.dto.request.CreateResumeRequest;
import com.harshit.job.dto.request.UpdatePersonalInfoRequest;
import com.harshit.job.dto.request.UpdateResumeRequest;
import com.harshit.job.dto.response.ResumeResponse;
import com.harshit.job.entity.Resume;

import java.util.List;

public interface ResumeService {

    ResumeResponse createResume(Long candidateId, CreateResumeRequest req);

    ResumeResponse getResumeById(Long resumeId, Long candidateId) throws ResourceNotFoundException;

    List<ResumeResponse> getMyResumes(Long candidateId);

    ResumeResponse updatePersonalInfo(
            Long resumeId, Long candidateId,
            UpdatePersonalInfoRequest req)
            throws ResourceNotFoundException;

    ResumeResponse updateSummary(Long resumeId, Long candidateId,
                                 String summary)
            throws ResourceNotFoundException;

    ResumeResponse updateResume(Long resumeId, Long candidateId, UpdateResumeRequest req)
            throws ResourceNotFoundException;

    ResumeResponse setDefaultResume(Long resumeId, Long candidateId) throws ResourceNotFoundException;

    void deleteResume(Long resumeId, Long candidateId) throws ResourceNotFoundException;

    Resume getResumeEntity(Long resumeId) throws ResourceNotFoundException;
}
