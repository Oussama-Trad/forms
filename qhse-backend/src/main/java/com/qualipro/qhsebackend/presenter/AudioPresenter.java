package com.qualipro.qhsebackend.presenter;

import com.qualipro.qhsebackend.dto.AudioResponseDTO;
import com.qualipro.qhsebackend.dto.FormRequestDTO;
import com.qualipro.qhsebackend.model.entity.Audio;
import com.qualipro.qhsebackend.model.entity.Form;
import com.qualipro.qhsebackend.model.repository.AudioRepository;
import com.qualipro.qhsebackend.model.repository.FormRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * Presenter (Service) layer for Audio processing pipeline.
 *
 * Current implementation is MOCKED — it simulates the Whisper + LLaMA
 * pipeline with hard-coded responses so the application runs without
 * real GROQ API calls.
 *
 * Production integration points are marked with TODO comments.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AudioPresenter {

    private final AudioRepository audioRepository;
    private final FormRepository  formRepository;

    /** Local directory where audio files are stored. */
    private static final String UPLOAD_DIR = "uploads/audio";

    // ─────────────────────────────────────────────────────────────────────────
    // PUBLIC API
    // ─────────────────────────────────────────────────────────────────────────

    /**
     * Full audio processing workflow:
     *  1. Save file to disk
     *  2. Persist Audio document (status = UPLOADED)
     *  3. Mock Whisper transcription
     *  4. Mock LLaMA extraction
     *  5. Auto-generate a Form from the extracted data
     *  6. Update Audio document (status = COMPLETED)
     *
     * @param file   uploaded audio file (multipart)
     * @param userId submitting user's ID
     * @return populated AudioResponseDTO with transcription and generated form ID
     */
    public AudioResponseDTO processAudio(MultipartFile file, String userId) {
        long startTime = System.currentTimeMillis();

        // ── Step 1: Persist file ──────────────────────────────────────────────
        String filePath = saveFileToDisk(file);

        // ── Step 2: Create initial Audio record ───────────────────────────────
        Audio audio = Audio.builder()
                .filePath(filePath)
                .userId(userId)
                .status("PROCESSING")
                .build();
        audio = audioRepository.save(audio);
        log.info("Audio saved: id={}, path={}", audio.getId(), filePath);

        // ── Step 3: Mock Whisper transcription ────────────────────────────────
        // TODO (production): call GROQ Whisper API with file bytes
        String transcription = mockWhisperTranscription(file.getOriginalFilename());
        log.info("Transcription (mock): {}", transcription);

        // ── Step 4: Mock LLaMA extraction ─────────────────────────────────────
        // TODO (production): call GROQ LLaMA API with the transcription text
        Map<String, Object> extractedData = mockLlamaExtraction(transcription);
        log.info("Extracted data (mock): {}", extractedData);

        // ── Step 5: Auto-generate Form ────────────────────────────────────────
        Form generatedForm = Form.builder()
                .type("INCIDENT")          // LLaMA would classify the form type
                .userId(userId)
                .audioId(audio.getId())
                .data(extractedData)
                .status("DRAFT")
                .build();
        generatedForm = formRepository.save(generatedForm);
        log.info("Form auto-generated: id={}", generatedForm.getId());

        // ── Step 6: Update Audio status ───────────────────────────────────────
        long processingTime = System.currentTimeMillis() - startTime;
        audio.setTranscription(transcription);
        audio.setStatus("COMPLETED");
        audio.setProcessingTime(processingTime);
        audioRepository.save(audio);

        // ── Step 7: Build response ────────────────────────────────────────────
        return AudioResponseDTO.builder()
                .id(audio.getId())
                .filePath(filePath)
                .userId(userId)
                .transcription(transcription)
                .status("COMPLETED")
                .uploadDate(audio.getUploadDate())
                .processingTime(processingTime)
                .generatedFormId(generatedForm.getId())
                .build();
    }

    /**
     * Retrieve all audio records for a specific user.
     */
    public List<Audio> getAudiosByUserId(String userId) {
        return audioRepository.findByUserId(userId);
    }

    /**
     * Retrieve audio records by processing status.
     */
    public List<Audio> getAudiosByStatus(String status) {
        return audioRepository.findByStatus(status);
    }

    // ─────────────────────────────────────────────────────────────────────────
    // PRIVATE HELPERS
    // ─────────────────────────────────────────────────────────────────────────

    /**
     * Save the uploaded file to the local uploads directory.
     * Uses a UUID prefix to avoid filename collisions.
     */
    private String saveFileToDisk(MultipartFile file) {
        try {
            Path uploadPath = Paths.get(UPLOAD_DIR);
            Files.createDirectories(uploadPath);

            String uniqueName = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Path targetPath = uploadPath.resolve(uniqueName);
            Files.copy(file.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);

            return targetPath.toString();
        } catch (IOException e) {
            throw new RuntimeException("Failed to store audio file", e);
        }
    }

    /**
     * MOCK — Simulates GROQ Whisper API response.
     * Replace this method body with a real HTTP call in production.
     *
     * @param fileName original file name (used to vary mock output)
     * @return mock transcription text
     */
    private String mockWhisperTranscription(String fileName) {
        return "Incident report: Today at 14:30 on Site A, a worker slipped on a wet floor " +
               "near the warehouse entrance. Severity is moderate. Immediate first aid was provided. " +
               "The area has been cordoned off. Reported by supervisor Jean Dupont. " +
               "Source file: " + fileName;
    }

    /**
     * MOCK — Simulates GROQ LLaMA structured-extraction response.
     * Replace this method body with a real HTTP call in production.
     *
     * @param transcription the Whisper output text to extract from
     * @return map of structured fields extracted from the transcription
     */
    private Map<String, Object> mockLlamaExtraction(String transcription) {
        Map<String, Object> data = new HashMap<>();
        data.put("formType",    "INCIDENT");
        data.put("date",        LocalDateTime.now().toString());
        data.put("location",    "Site A - Warehouse Entrance");
        data.put("severity",    "MODERATE");
        data.put("description", "Worker slipped on wet floor");
        data.put("reporter",    "Jean Dupont");
        data.put("actionTaken", "First aid provided, area cordoned off");
        data.put("rawText",     transcription);
        return data;
    }
}
