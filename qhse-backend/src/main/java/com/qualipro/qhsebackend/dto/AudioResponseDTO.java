package com.qualipro.qhsebackend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * DTO returned when an audio upload/processing result is communicated.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AudioResponseDTO {

    private String id;
    private String filePath;
    private String userId;
    private String transcription;
    private String status;
    private LocalDateTime uploadDate;
    private Long processingTime;

    /** ID of the Form auto-generated from this audio, if applicable. */
    private String generatedFormId;
}
