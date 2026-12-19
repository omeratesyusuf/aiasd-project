// serves: REQ-002

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { sportLabel } from '../constants/sport-labels';

const API_URL = 'https://aiasd-project-q9rz.onrender.com';

type Training = {
  day: string;
  training: string;
};

export default function AgendaScreen() {
  const router = useRouter();
  const { sport } = useLocalSearchParams<{ sport: string }>();

  const [agenda, setAgenda] = useState<Training[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadAgenda() {
      setLoading(true);
      setError('');
      setAgenda([]);

      try {
        const response = await fetch(
          `${API_URL}/sports/${encodeURIComponent(sport || '')}/agenda`
        );

        if (!response.ok) {
          throw new Error('Ajanda yüklenemedi.');
        }

        const result = await response.json();
        setAgenda(result.agenda || []);
      } catch {
        setError('Antrenman programı yüklenemedi.');
      } finally {
        setLoading(false);
      }
    }

    loadAgenda();
  }, [sport]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Antrenmanlarım</Text>

      <Text style={styles.subtitle}>
        {sportLabel(sport || '')}
      </Text>

      {loading ? (
        <ActivityIndicator size="large" color="#2563EB" />
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : agenda.length === 0 ? (
        <Text style={styles.subtitle}>
          Bu branş için henüz antrenman programı yok.
        </Text>
      ) : (
        agenda.map((item, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.day}>{item.day}</Text>
            <Text style={styles.training}>{item.training}</Text>
          </View>
        ))
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>Geri Dön</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 60,
    backgroundColor: '#F5F8FF',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 24,
    color: '#475569',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  day: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  training: {
    fontSize: 17,
    marginTop: 8,
    color: '#1E293B',
  },
  error: {
    color: '#DC2626',
    fontSize: 16,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});