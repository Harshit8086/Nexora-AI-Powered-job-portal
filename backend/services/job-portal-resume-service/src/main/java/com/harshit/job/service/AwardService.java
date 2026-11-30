package com.harshit.job.service;

import com.harshit.job.common.dto.response.AwardResponse;
import com.harshit.job.common.exception.ResourceNotFoundException;
import com.harshit.job.dto.request.AddAwardRequest;

import java.util.List;

public interface AwardService {

    AwardResponse addAward(Long resumeId, Long candidateId, AddAwardRequest req)
            throws ResourceNotFoundException;

    List<AwardResponse> getAwards(Long resumeId) throws ResourceNotFoundException;

    AwardResponse updateAward(Long awardId, Long resumeId, Long candidateId, AddAwardRequest req)
            throws ResourceNotFoundException;

    void deleteAward(Long awardId, Long resumeId, Long candidateId) throws ResourceNotFoundException;
}
