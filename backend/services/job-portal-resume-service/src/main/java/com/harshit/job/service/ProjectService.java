package com.harshit.job.service;

import com.harshit.job.common.dto.response.ProjectResponse;
import com.harshit.job.common.exception.ResourceNotFoundException;
import com.harshit.job.dto.request.AddProjectRequest;

import java.util.List;

public interface ProjectService {

    ProjectResponse addProject(Long resumeId, Long candidateId, AddProjectRequest req)
            throws ResourceNotFoundException;

    List<ProjectResponse> getProjects(Long resumeId) throws ResourceNotFoundException;

    ProjectResponse updateProject(Long projectId, Long resumeId, Long candidateId,
            AddProjectRequest req) throws ResourceNotFoundException;

    void deleteProject(Long projectId, Long resumeId, Long candidateId)
            throws ResourceNotFoundException;
}
