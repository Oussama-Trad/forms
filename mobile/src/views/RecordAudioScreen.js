/**
 * RecordAudioScreen.js – Audio recording and upload screen.
 *
 * MVP role: VIEW
 * Delegates audio capture and upload logic to AudioPresenter.
 *
 * Features:
 *  - Record audio using expo-av
 *  - Upload recorded file to the backend
 *  - Shows transcription and generated form ID on completion
 *
 * Required:  expo install expo-av
 */
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  ScrollView,
} from 'react-native';
import { Audio } from 'expo-av';
import AudioPresenter from '../presenters/AudioPresenter';

// Hardcoded demo userId – replace with auth context / AsyncStorage in production
const DEMO_USER_ID = '65f1000000000000000000a3';

export default function RecordAudioScreen() {
  const [recording,     setRecording]     = useState(null);  // expo-av Recording object
  const [isRecording,   setIsRecording]   = useState(false);
  const [isUploading,   setIsUploading]   = useState(false);
  const [result,        setResult]        = useState(null);  // AudioResponseDTO from server
  const recordingRef = useRef(null);

  // ── Start recording ─────────────────────────────────────────────────────────
  const startRecording = async () => {
    try {
      // Request microphone permission
      const { granted } = await Audio.requestPermissionsAsync();
      if (!granted) {
        Alert.alert('Permission denied', 'Microphone access is required to record audio.');
        return;
      }

      await Audio.setAudioModeAsync({ allowsRecordingIOS: true, playsInSilentModeIOS: true });

      const { recording: rec } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      recordingRef.current = rec;
      setRecording(rec);
      setIsRecording(true);
      setResult(null);
    } catch (err) {
      Alert.alert('Error', 'Could not start recording: ' + err.message);
    }
  };

  // ── Stop recording & upload ─────────────────────────────────────────────────
  const stopAndUpload = async () => {
    if (!recordingRef.current) return;

    try {
      setIsRecording(false);
      await recordingRef.current.stopAndUnloadAsync();
      const uri = recordingRef.current.getURI();  // local file URI
      recordingRef.current = null;
      setRecording(null);

      // Upload via presenter
      setIsUploading(true);
      const response = await AudioPresenter.uploadAudio(uri, DEMO_USER_ID);
      setResult(response);
    } catch (err) {
      Alert.alert('Upload Failed', err.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Audio Report</Text>
      <Text style={styles.subtitle}>
        Press Record, speak your QHSE report, then stop to process automatically.
      </Text>

      {/* Record / Stop button */}
      <TouchableOpacity
        style={[styles.recordBtn, isRecording && styles.recordingActive]}
        onPress={isRecording ? stopAndUpload : startRecording}
        disabled={isUploading}
        activeOpacity={0.8}
      >
        <Text style={styles.recordIcon}>{isRecording ? '⏹' : '🎙'}</Text>
        <Text style={styles.recordBtnText}>
          {isRecording ? 'Stop & Upload' : 'Start Recording'}
        </Text>
      </TouchableOpacity>

      {/* Recording indicator */}
      {isRecording && (
        <View style={styles.indicatorRow}>
          <View style={styles.redDot} />
          <Text style={styles.indicatorText}>Recording in progress…</Text>
        </View>
      )}

      {/* Upload spinner */}
      {isUploading && (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color="#0057B7" />
          <Text style={styles.loadingText}>Processing with AI (Whisper + LLaMA)…</Text>
        </View>
      )}

      {/* Result card */}
      {result && (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>✅ Processing Complete</Text>

          <Text style={styles.resultLabel}>Transcription:</Text>
          <Text style={styles.resultValue}>{result.transcription}</Text>

          <Text style={styles.resultLabel}>Generated Form ID:</Text>
          <Text style={styles.resultValue}>{result.generatedFormId}</Text>

          <Text style={styles.resultLabel}>Processing Time:</Text>
          <Text style={styles.resultValue}>{result.processingTime} ms</Text>
        </View>
      )}
    </ScrollView>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container:       { flex: 1, backgroundColor: '#F0F4F8' },
  content:         { padding: 24, alignItems: 'center' },
  header:          { fontSize: 26, fontWeight: '800', color: '#212121', marginBottom: 8 },
  subtitle:        { fontSize: 14, color: '#757575', textAlign: 'center', marginBottom: 40, lineHeight: 21 },
  recordBtn: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#0057B7',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#0057B7',
    shadowOpacity: 0.4,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
    marginBottom: 24,
  },
  recordingActive: { backgroundColor: '#D32F2F', shadowColor: '#D32F2F' },
  recordIcon:      { fontSize: 48, marginBottom: 8 },
  recordBtnText:   { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  indicatorRow:    { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  redDot:          { width: 10, height: 10, borderRadius: 5, backgroundColor: '#D32F2F', marginRight: 8 },
  indicatorText:   { color: '#D32F2F', fontWeight: '600' },
  loadingBox:      { alignItems: 'center', marginVertical: 20 },
  loadingText:     { marginTop: 12, color: '#616161', fontSize: 14 },
  resultCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginTop: 24,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  resultTitle:  { fontSize: 16, fontWeight: '700', color: '#2E7D32', marginBottom: 16 },
  resultLabel:  { fontSize: 12, color: '#9E9E9E', fontWeight: '600', marginTop: 10, textTransform: 'uppercase' },
  resultValue:  { fontSize: 14, color: '#212121', marginTop: 4, lineHeight: 20 },
});
