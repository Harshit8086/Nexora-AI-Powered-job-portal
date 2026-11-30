package com.harshit.job.service;

import com.harshit.job.common.dto.response.ResumeParseJobResponse;
import com.harshit.job.common.exception.ResourceNotFoundException;
import com.harshit.job.dto.request.ParseResumeRequest;

import java.util.List;

public interface ResumeParseJobService {

    ResumeParseJobResponse submitParseJob(Long candidateId, ParseResumeRequest req);

    ResumeParseJobResponse getParseJob(Long jobId, Long candidateId) throws ResourceNotFoundException;

    List<ResumeParseJobResponse> getMyParseJobs(Long candidateId);
}
