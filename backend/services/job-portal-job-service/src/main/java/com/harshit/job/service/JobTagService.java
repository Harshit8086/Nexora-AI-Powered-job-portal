package com.harshit.job.service;

import com.harshit.job.common.dto.response.JobTagResponse;
import com.harshit.job.common.exception.JobException;
import com.harshit.job.common.exception.ResourceNotFoundException;
import com.harshit.job.dto.request.BulkJobTagRequest;
import com.harshit.job.dto.request.JobTagRequest;
import com.harshit.job.dto.response.BulkJobTagResponse;
import com.harshit.job.entity.JobTag;

import java.util.List;
import java.util.Set;

public interface JobTagService {

    JobTagResponse createTag(JobTagRequest req) throws JobException;

    BulkJobTagResponse createTagsBulk(BulkJobTagRequest req);

    List<JobTagResponse> getAllTags();

    List<JobTagResponse> searchTags(String keyword);

    JobTagResponse getTagById(Long id) throws ResourceNotFoundException;

    JobTagResponse updateTag(Long id, JobTagRequest req)
            throws ResourceNotFoundException, JobException;

    void deleteTag(Long id) throws ResourceNotFoundException;

    /** Used internally to load tags by IDs for job creation. */
    Set<JobTag> getTagEntitiesByIds(Set<Long> ids) throws ResourceNotFoundException;
}
