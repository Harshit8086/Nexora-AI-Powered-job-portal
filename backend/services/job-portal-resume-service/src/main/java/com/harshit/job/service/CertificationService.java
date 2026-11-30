package com.harshit.job.service;

import com.harshit.job.common.dto.response.CertificationResponse;
import com.harshit.job.common.exception.ResourceNotFoundException;
import com.harshit.job.dto.request.AddCertificationRequest;

import java.util.List;

public interface CertificationService {

    CertificationResponse addCertification(Long resumeId, Long candidateId, AddCertificationRequest req)
            throws ResourceNotFoundException;

    List<CertificationResponse> getCertifications(Long resumeId) throws ResourceNotFoundException;

    CertificationResponse updateCertification(Long certificationId, Long resumeId, Long candidateId,
            AddCertificationRequest req) throws ResourceNotFoundException;

    void deleteCertification(Long certificationId, Long resumeId, Long candidateId)
            throws ResourceNotFoundException;
}
