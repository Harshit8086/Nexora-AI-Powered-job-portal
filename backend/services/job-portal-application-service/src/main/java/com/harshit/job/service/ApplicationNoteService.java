package com.harshit.job.service;

import com.harshit.job.common.dto.response.ApplicationNoteResponse;
import com.harshit.job.common.exception.ApplicationException;
import com.harshit.job.common.exception.ResourceNotFoundException;
import com.harshit.job.dto.request.AddApplicationNoteRequest;

import java.util.List;

public interface ApplicationNoteService {

    ApplicationNoteResponse addNote(
            Long applicationId, Long employerId,
                                     AddApplicationNoteRequest req)
            throws ResourceNotFoundException, ApplicationException;

    List<ApplicationNoteResponse> getNotesByApplication(
            Long applicationId, Long employerId)
            throws ResourceNotFoundException, ApplicationException;

    void deleteNote(Long noteId, Long applicationId, Long employerId)
            throws ResourceNotFoundException, ApplicationException;
}
