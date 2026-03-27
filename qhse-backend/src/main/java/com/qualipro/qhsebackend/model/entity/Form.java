package com.qualipro.qhsebackend.model.entity;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.Map;

/**
 * Form entity stored in the "forms" MongoDB collection.
 * Represents a QHSE form filled via audio transcription or manually.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "forms")
public class Form {

    /** MongoDB document ID (auto-generated). */
    @Id
    private String id;

    /**
     * Type of QHSE form:
     * e.g., INCIDENT, AUDIT, INSPECTION, RISK_ASSESSMENT
     */
    private String type;

    /** Reference to the user who created this form. */
    private String userId;

    /** Reference to the audio recording that generated this form (nullable). */
    private String audioId;

    /**
     * Dynamic form fields extracted by AI or filled manually.
     * Keys are field names, values are field values.
     * Example: {"location": "Site A", "severity": "HIGH"}
     */
    private Map<String, Object> data;

    /**
     * Processing/review status:
     * DRAFT, PENDING_REVIEW, APPROVED, REJECTED
     */
    @Builder.Default
    private String status = "DRAFT";

    /** When the form was first created. */
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    /** When the form was last modified. */
    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();
}
