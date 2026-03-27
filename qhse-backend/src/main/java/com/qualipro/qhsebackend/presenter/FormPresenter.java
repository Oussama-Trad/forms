package com.qualipro.qhsebackend.presenter;

import com.qualipro.qhsebackend.dto.FormRequestDTO;
import com.qualipro.qhsebackend.model.entity.Form;
import com.qualipro.qhsebackend.model.repository.FormRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * Presenter (Service) layer for Form CRUD operations.
 * Handles validation, business rules, and delegates persistence to FormRepository.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class FormPresenter {

    private final FormRepository formRepository;

    // ─── CREATE ──────────────────────────────────────────────────────────────

    /**
     * Create and persist a new QHSE form.
     *
     * @param dto form creation payload
     * @return the saved Form entity
     */
    public Form createForm(FormRequestDTO dto) {
        validateForm(dto);

        Form form = Form.builder()
                .type(dto.getType())
                .userId(dto.getUserId())
                .audioId(dto.getAudioId())
                .data(dto.getData())
                .status(dto.getStatus() != null ? dto.getStatus() : "DRAFT")
                .build();

        Form saved = formRepository.save(form);
        log.info("Form created: id={}, type={}, user={}", saved.getId(), saved.getType(), saved.getUserId());
        return saved;
    }

    // ─── READ ─────────────────────────────────────────────────────────────────

    public List<Form> getAllForms() {
        return formRepository.findAll();
    }

    public Optional<Form> getFormById(String id) {
        return formRepository.findById(id);
    }

    public List<Form> getFormsByUserId(String userId) {
        return formRepository.findByUserId(userId);
    }

    public List<Form> getFormsByType(String type) {
        return formRepository.findByType(type);
    }

    public List<Form> getFormsByStatus(String status) {
        return formRepository.findByStatus(status);
    }

    // ─── UPDATE ───────────────────────────────────────────────────────────────

    /**
     * Update an existing form.
     * Merges fields from the DTO into the existing document.
     *
     * @param id  formID to update
     * @param dto updated fields
     * @return updated Form entity, or empty if not found
     */
    public Optional<Form> updateForm(String id, FormRequestDTO dto) {
        return formRepository.findById(id).map(existing -> {
            // Only update non-null fields
            if (dto.getType() != null)   existing.setType(dto.getType());
            if (dto.getData() != null)   existing.setData(dto.getData());
            if (dto.getStatus() != null) existing.setStatus(dto.getStatus());
            existing.setUpdatedAt(LocalDateTime.now());

            Form updated = formRepository.save(existing);
            log.info("Form updated: id={}", updated.getId());
            return updated;
        });
    }

    // ─── DELETE ───────────────────────────────────────────────────────────────

    /**
     * Delete a form by its ID.
     *
     * @param id form ID
     * @return true if deleted, false if not found
     */
    public boolean deleteForm(String id) {
        if (!formRepository.existsById(id)) {
            return false;
        }
        formRepository.deleteById(id);
        log.info("Form deleted: id={}", id);
        return true;
    }

    // ─── VALIDATION ───────────────────────────────────────────────────────────

    /**
     * Business-level validation for form creation / approval.
     * Throws IllegalArgumentException if validation fails.
     *
     * @param dto form request to validate
     */
    public void validateForm(FormRequestDTO dto) {
        if (dto.getType() == null || dto.getType().isBlank()) {
            throw new IllegalArgumentException("Form type must not be blank");
        }
        if (dto.getUserId() == null || dto.getUserId().isBlank()) {
            throw new IllegalArgumentException("userId must not be blank");
        }
        // Extend with further domain-specific rules as needed
    }
}
