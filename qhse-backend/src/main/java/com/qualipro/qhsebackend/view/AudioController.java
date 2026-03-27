package com.qualipro.qhsebackend.view;

import com.qualipro.qhsebackend.dto.AudioResponseDTO;
import com.qualipro.qhsebackend.model.entity.Audio;
import com.qualipro.qhsebackend.presenter.AudioPresenter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

/**
 * REST Controller (View layer) for Audio endpoints.
 * Delegates processing to AudioPresenter.
 *
 * Base path: /api/audio
 */
@RestController
@RequestMapping("/api/audio")
@RequiredArgsConstructor
public class AudioController {

    private final AudioPresenter audioPresenter;

    /**
     * POST /api/audio/upload
     * Upload an audio file and trigger the mocked Whisper + LLaMA pipeline.
     *
     * Multipart parameters:
     *   - file   : audio file (m4a, mp3, wav, etc.)
     *   - userId : ID of the submitting user
     *
     * Returns an AudioResponseDTO containing the transcription
     * and the ID of the auto-generated form.
     */
    @PostMapping("/upload")
    public ResponseEntity<AudioResponseDTO> uploadAudio(
            @RequestParam("file")   MultipartFile file,
            @RequestParam("userId") String userId) {

        AudioResponseDTO response = audioPresenter.processAudio(file, userId);
        return ResponseEntity.ok(response);
    }

    /**
     * GET /api/audio?userId=xxx
     * List all audio records for a given user.
     */
    @GetMapping
    public ResponseEntity<List<Audio>> getAudios(
            @RequestParam(required = false) String userId,
            @RequestParam(required = false) String status) {

        if (userId != null) return ResponseEntity.ok(audioPresenter.getAudiosByUserId(userId));
        if (status != null) return ResponseEntity.ok(audioPresenter.getAudiosByStatus(status));
        // Fall-back: return all audios (useful for admin views)
        return ResponseEntity.ok(audioPresenter.getAudiosByStatus("COMPLETED"));
    }
}
