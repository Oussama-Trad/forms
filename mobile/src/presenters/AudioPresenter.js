/**
 * AudioPresenter.js – Frontend Presenter for audio upload and processing.
 *
 * MVP role: PRESENTER
 * Wraps AudioService; RecordAudioScreen delegates to this presenter.
 */
import { AudioService } from '../services/ApiService';

const AudioPresenter = {
  /**
   * Upload a recorded audio file and receive the AI-processed result.
   *
   * @param {string} fileUri  – local file URI from expo-av
   * @param {string} userId   – ID of the recording user
   * @returns {Promise<AudioResponseDTO>}
   */
  uploadAudio: (fileUri, userId) => AudioService.uploadAudio(fileUri, userId),

  /** Fetch all audio records for a specific user. */
  getAudiosByUserId: (userId) => AudioService.getAudiosByUserId(userId),
};

export default AudioPresenter;
