package com.qualipro.qhsebackend.model.entity;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

/**
 * Audio entity stored in the "audios" MongoDB collection.
 * Tracks uploaded audio files and their AI-processing lifecycle.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "audios")
public class Audio {

    /** MongoDB document ID (auto-generated). */
    @Id
    private String id;

    /** Relative path (or URL) to the stored audio file. */
    private String filePath;

    /** Reference to the user who uploaded this audio. */
    private String userId;

    /** Whisper transcription result (populated after processing). */
    private String transcription;

    /**
     * Processing status:
     * UPLOADED    - file received, not yet processed
     * PROCESSING  - Whisper/LLaMA pipeline running
     * COMPLETED   - transcription and extraction done
     * FAILED      - processing error
     */
    @Builder.Default
    private String status = "UPLOADED";

    /** When the audio file was uploaded. */
    @Builder.Default
    private LocalDateTime uploadDate = LocalDateTime.now();

    /** Total AI processing time in milliseconds (set after completion). */
    private Long processingTime;
}
