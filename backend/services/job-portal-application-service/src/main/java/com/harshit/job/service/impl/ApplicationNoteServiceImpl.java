package com.harshit.job.service.impl;

import com.harshit.job.common.dto.response.ApplicationNoteResponse;
import com.harshit.job.common.exception.ApplicationException;
import com.harshit.job.common.exception.ResourceNotFoundException;
import com.harshit.job.dto.request.AddApplicationNoteRequest;
import com.harshit.job.entity.Application;
import com.harshit.job.entity.ApplicationNote;
import com.harshit.job.event.ApplicationEventPublisher;
import com.harshit.job.mapper.ApplicationMapper;
import com.harshit.job.repository.ApplicationNoteRepository;
import com.harshit.job.service.ApplicationNoteService;
import com.harshit.job.service.ApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ApplicationNoteServiceImpl implements ApplicationNoteService {

    private final ApplicationNoteRepository noteRepository;
    private final ApplicationService applicationService;
    private final ApplicationEventPublisher eventPublisher;

    // ── Add ───────────────────────────────────────────────────────────────────

    @Override
    @Transactional
    public ApplicationNoteResponse addNote(Long applicationId, Long employerId,
                                            AddApplicationNoteRequest req)
            throws ResourceNotFoundException, ApplicationException {
        Application application = applicationService
                .getApplicationEntity(applicationId);

        assertEmployer(application, employerId);

        ApplicationNote note = ApplicationNote.builder()
                .application(application)
                .addedByUserId(employerId)
                .content(req.getContent())
                .build();

        ApplicationNoteResponse response = ApplicationMapper.toNoteResponse(noteRepository.save(note));
        eventPublisher.publishNoteAdded(application);
        return response;
    }

    // ── Read ──────────────────────────────────────────────────────────────────

    @Override
    @Transactional(readOnly = true)
    public List<ApplicationNoteResponse> getNotesByApplication(Long applicationId, Long employerId)
            throws ResourceNotFoundException, ApplicationException {
        Application application = applicationService.getApplicationEntity(applicationId);
        assertEmployer(application, employerId);

        return noteRepository.findByApplicationIdOrderByCreatedAtDesc(applicationId)
                .stream()
                .map(ApplicationMapper::toNoteResponse)
                .collect(Collectors.toList());
    }

    // ── Delete ────────────────────────────────────────────────────────────────

    @Override
    @Transactional
    public void deleteNote(Long noteId, Long applicationId, Long employerId)
            throws ResourceNotFoundException, ApplicationException {
        Application application = applicationService.getApplicationEntity(applicationId);
        assertEmployer(application, employerId);

        ApplicationNote note = noteRepository.findById(noteId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Note not found with id: " + noteId));

        if (!note.getApplication().getId().equals(applicationId)) {
            throw new ApplicationException(
                    "Note does not belong to application with id: " + applicationId);
        }

        noteRepository.delete(note);
    }

    // ── Private utilities ─────────────────────────────────────────────────────

    private void assertEmployer(Application application, Long employerId) throws ApplicationException {
        if (!application.getEmployerId().equals(employerId)) {
            throw new ApplicationException("You are not the employer for this application");
        }
    }
}
