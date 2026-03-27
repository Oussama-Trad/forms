package com.qualipro.qhsebackend.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.util.Map;

/**
 * DTO for creating or updating a Form via the REST API.
 */
@Data
public class FormRequestDTO {

    @NotBlank(message = "Form type is required (e.g. INCIDENT, AUDIT)")
    private String type;

    @NotBlank(message = "userId is required")
    private String userId;

    /** Optional: links this form to an audio transcription source */
    private String audioId;

    /**
     * Dynamic field map extracted from audio or entered manually.
     * Example: {"location": "Site A", "severity": "HIGH", "description": "..."}
     */
    private Map<String, Object> data;

    /** Defaults to DRAFT on creation; can be set to PENDING_REVIEW, APPROVED, REJECTED */
    private String status = "DRAFT";
}
