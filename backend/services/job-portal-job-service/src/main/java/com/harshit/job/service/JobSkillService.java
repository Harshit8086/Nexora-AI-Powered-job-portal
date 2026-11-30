package com.harshit.job.service;

import com.harshit.job.common.domain.SkillCategory;
import com.harshit.job.common.dto.response.JobSkillResponse;
import com.harshit.job.common.exception.JobException;
import com.harshit.job.common.exception.ResourceNotFoundException;
import com.harshit.job.dto.request.BulkJobSkillRequest;
import com.harshit.job.dto.request.JobSkillRequest;
import com.harshit.job.dto.response.BulkJobSkillResponse;
import com.harshit.job.entity.JobSkill;

import java.util.List;
import java.util.Set;

public interface JobSkillService {

    JobSkillResponse createSkill(JobSkillRequest req) throws JobException;

    BulkJobSkillResponse createSkillsBulk(BulkJobSkillRequest req);

    List<JobSkillResponse> getAllSkills();

    List<JobSkillResponse> getSkillsByCategory(SkillCategory category);

    List<JobSkillResponse> searchSkills(String keyword);

    JobSkillResponse getSkillById(Long id) throws ResourceNotFoundException;

    JobSkillResponse updateSkill(Long id, JobSkillRequest req)
            throws ResourceNotFoundException, JobException;

    void deleteSkill(Long id) throws ResourceNotFoundException;

    /** Used internally to load skills by IDs for job creation. */
    Set<JobSkill> getSkillEntitiesByIds(Set<Long> ids) throws ResourceNotFoundException;
}
