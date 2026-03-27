/**
 * HomeScreen.js – Displays the list of QHSE forms.
 *
 * MVP role: VIEW
 * Delegates data fetching to FormPresenter.
 *
 * Features:
 *  - Loads and displays all forms for the logged-in user
 *  - Color-coded status badges
 *  - Tap a form → navigate to FormDetailScreen
 *  - Pull-to-refresh support
 */
import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from 'react-native';
import FormPresenter from '../presenters/FormPresenter';

// Status → colour mapping for badges
const STATUS_COLORS = {
  DRAFT:          { bg: '#E3F2FD', text: '#1565C0' },
  PENDING_REVIEW: { bg: '#FFF8E1', text: '#F57F17' },
  APPROVED:       { bg: '#E8F5E9', text: '#2E7D32' },
  REJECTED:       { bg: '#FFEBEE', text: '#B71C1C' },
};

export default function HomeScreen({ navigation }) {
  const [forms,     setForms]     = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Load forms from the API via FormPresenter
  const loadForms = useCallback(async () => {
    try {
      const data = await FormPresenter.getAllForms();
      setForms(data);
    } catch (err) {
      Alert.alert('Error', 'Failed to load forms. ' + err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { loadForms(); }, [loadForms]);

  const onRefresh = () => {
    setRefreshing(true);
    loadForms();
  };

  // Render a single form card
  const renderItem = ({ item }) => {
    const badge = STATUS_COLORS[item.status] || STATUS_COLORS.DRAFT;
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('FormDetail', { formId: item.id, form: item })}
        activeOpacity={0.75}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.formType}>{item.type}</Text>
          <View style={[styles.badge, { backgroundColor: badge.bg }]}>
            <Text style={[styles.badgeText, { color: badge.text }]}>{item.status}</Text>
          </View>
        </View>
        {item.data?.location && (
          <Text style={styles.location}>📍 {item.data.location}</Text>
        )}
        <Text style={styles.date}>
          {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : '—'}
        </Text>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0057B7" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Forms</Text>
      <FlatList
        data={forms}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={forms.length === 0 && styles.emptyContainer}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No forms found. Record your first report!</Text>
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#0057B7']} />
        }
      />
    </View>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container:      { flex: 1, backgroundColor: '#F0F4F8', padding: 16 },
  center:         { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header:         { fontSize: 26, fontWeight: '800', color: '#212121', marginBottom: 16 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  cardHeader:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  formType:       { fontSize: 16, fontWeight: '700', color: '#212121' },
  badge:          { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3 },
  badgeText:      { fontSize: 11, fontWeight: '600' },
  location:       { fontSize: 13, color: '#616161', marginBottom: 4 },
  date:           { fontSize: 12, color: '#9E9E9E' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText:      { fontSize: 15, color: '#9E9E9E', textAlign: 'center', marginTop: 80 },
});
