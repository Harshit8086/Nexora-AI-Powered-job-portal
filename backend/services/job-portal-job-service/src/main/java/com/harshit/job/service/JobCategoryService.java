package com.harshit.job.service;

import com.harshit.job.common.dto.response.JobCategoryResponse;
import com.harshit.job.common.exception.JobException;
import com.harshit.job.common.exception.ResourceNotFoundException;
import com.harshit.job.dto.request.BulkJobCategoryRequest;
import com.harshit.job.dto.request.JobCategoryRequest;
import com.harshit.job.dto.response.BulkJobCategoryResponse;
import com.harshit.job.entity.JobCategory;

import java.util.List;

public interface JobCategoryService {

    JobCategoryResponse createCategory(JobCategoryRequest req)
            throws JobException, ResourceNotFoundException;

    BulkJobCategoryResponse createCategoriesBulk(BulkJobCategoryRequest req);

    List<JobCategoryResponse> getAllCategories();

    List<JobCategoryResponse> getRootCategories();

    JobCategoryResponse getCategoryById(Long id) throws ResourceNotFoundException;

    JobCategoryResponse getCategoryBySlug(String slug) throws ResourceNotFoundException;

    JobCategoryResponse updateCategory(Long id, JobCategoryRequest req)
            throws ResourceNotFoundException, JobException;

    void deleteCategory(Long id) throws ResourceNotFoundException;

    /** Used internally. */
    JobCategory getCategoryEntityById(Long id) throws ResourceNotFoundException;
}
