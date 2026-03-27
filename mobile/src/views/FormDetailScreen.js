/**
 * FormDetailScreen.js – Shows the full details of a single QHSE form.
 *
 * MVP role: VIEW
 * Receives form data via navigation params (already fetched by HomeScreen).
 * Also supports reloading from the API via FormPresenter.
 *
 * Navigation params:
 *   - formId : string  (MongoDB _id)
 *   - form   : object  (optional, pre-loaded form data)
 */
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
} from 'react-native';
import FormPresenter from '../presenters/FormPresenter';

const STATUS_COLORS = {
  DRAFT:          { bg: '#E3F2FD', text: '#1565C0' },
  PENDING_REVIEW: { bg: '#FFF8E1', text: '#F57F17' },
  APPROVED:       { bg: '#E8F5E9', text: '#2E7D32' },
  REJECTED:       { bg: '#FFEBEE', text: '#B71C1C' },
};

export default function FormDetailScreen({ route, navigation }) {
  const { formId, form: preloadedForm } = route.params;

  const [form,    setForm]    = useState(preloadedForm || null);
  const [loading, setLoading] = useState(!preloadedForm);

  // Reload from server if no pre-loaded form was passed
  useEffect(() => {
    if (!preloadedForm) {
      FormPresenter.getFormById(formId)
        .then(setForm)
        .catch(err => Alert.alert('Error', err.message))
        .finally(() => setLoading(false));
    }
  }, [formId, preloadedForm]);

  const handleDelete = () => {
    Alert.alert('Delete Form', 'Are you sure you want to delete this form?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive',
        onPress: async () => {
          try {
            await FormPresenter.deleteForm(formId);
            navigation.goBack();
          } catch (err) {
            Alert.alert('Error', err.message);
          }
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0057B7" />
      </View>
    );
  }

  if (!form) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Form not found.</Text>
      </View>
    );
  }

  const badge = STATUS_COLORS[form.status] || STATUS_COLORS.DRAFT;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header row */}
      <View style={styles.headerRow}>
        <Text style={styles.formType}>{form.type}</Text>
        <View style={[styles.badge, { backgroundColor: badge.bg }]}>
          <Text style={[styles.badgeText, { color: badge.text }]}>{form.status}</Text>
        </View>
      </View>

      <Text style={styles.formId}>ID: {form.id}</Text>
      <Text style={styles.formDate}>
        Created: {form.createdAt ? new Date(form.createdAt).toLocaleString() : '—'}
      </Text>

      {/* Dynamic data fields */}
      <Text style={styles.sectionTitle}>Form Data</Text>
      <View style={styles.dataCard}>
        {form.data
          ? Object.entries(form.data).map(([key, value]) => (
              <View key={key} style={styles.dataRow}>
                <Text style={styles.dataKey}>{key}</Text>
                <Text style={styles.dataValue}>
                  {Array.isArray(value) ? value.join(', ') : String(value)}
                </Text>
              </View>
            ))
          : <Text style={styles.noData}>No data fields.</Text>
        }
      </View>

      {/* Audio reference */}
      {form.audioId && (
        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>🎙 Generated from audio:</Text>
          <Text style={styles.infoValue}>{form.audioId}</Text>
        </View>
      )}

      {/* Delete button */}
      <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
        <Text style={styles.deleteBtnText}>🗑  Delete Form</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: '#F0F4F8' },
  content:      { padding: 20, paddingBottom: 40 },
  center:       { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText:    { fontSize: 16, color: '#B71C1C' },
  headerRow:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  formType:     { fontSize: 22, fontWeight: '800', color: '#212121' },
  badge:        { borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4 },
  badgeText:    { fontSize: 12, fontWeight: '700' },
  formId:       { fontSize: 11, color: '#BDBDBD', marginBottom: 2, fontFamily: 'monospace' },
  formDate:     { fontSize: 13, color: '#757575', marginBottom: 20 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#424242', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1 },
  dataCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    marginBottom: 16,
  },
  dataRow:   { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  dataKey:   { fontSize: 13, color: '#9E9E9E', fontWeight: '600', flex: 1 },
  dataValue: { fontSize: 13, color: '#212121', flex: 2, textAlign: 'right' },
  noData:    { color: '#BDBDBD', fontStyle: 'italic' },
  infoBox:   { backgroundColor: '#E8EAF6', borderRadius: 10, padding: 14, marginBottom: 20 },
  infoLabel: { fontSize: 12, color: '#3949AB', fontWeight: '600', marginBottom: 4 },
  infoValue: { fontSize: 12, color: '#3949AB', fontFamily: 'monospace' },
  deleteBtn: {
    backgroundColor: '#FFEBEE',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  deleteBtnText: { color: '#B71C1C', fontWeight: '700', fontSize: 15 },
});
