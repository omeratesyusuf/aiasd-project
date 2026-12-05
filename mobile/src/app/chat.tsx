
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, Alert
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';

// serves: REQ-009
// serves: REQ-010
const API_URL = 'https://aiasd-project-q9rz.onrender.com';

type ChatAnswer = {
  message: string;
  answer: string;
};

export default function ChatScreen() {
  const { token } = useLocalSearchParams<{ token: string }>();
  const [message, setMessage] = useState('');
  const [answers, setAnswers] = useState<ChatAnswer[]>([]);
  const [loading, setLoading] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportingIndex, setReportingIndex] = useState<number | null>(null);

  async function sendMessage() {
    const question = message.trim();
    if (!question || loading) return;

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token || ''}`,
        },
        body: JSON.stringify({ message: question }),
      });

      const data = await response.json();

      if (response.status === 429) {
        Alert.alert('Limit', 'Günlük mesaj hakkın doldu.');
      } else if (response.status === 503) {
        Alert.alert('Servis hatası', 'AI servisi şu anda kullanılamıyor.');
      } else if (response.status === 401) {
        Alert.alert('Oturum', 'Tekrar giriş yapmalısın.');
      } else if (!response.ok) {
        Alert.alert('Hata', data.detail || 'Mesaj gönderilemedi.');
      } else {
        setAnswers(prev => [
          ...prev,
          { message: question, answer: String(data.answer || '') }
        ]);
        setMessage('');
      }
    } catch {
      Alert.alert('Bağlantı hatası', 'Sunucuya ulaşılamadı.');
    } finally {
      setLoading(false);
    }
  }

  async function reportAnswer(item: ChatAnswer, index: number) {
    if (reportingIndex !== null) return;
    if (!reportReason.trim()) {
  Alert.alert('Uyarı', 'Lütfen bildirim gerekçesini yaz.');
  return;
}
    setReportingIndex(index);

    try {
      const response = await fetch(`${API_URL}/chat/report`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token || ''}`,
        },
        body: JSON.stringify({
          message: item.message,
          answer: item.answer,
          reason: reportReason.trim(),
        }),
      });

      if (response.status === 201) {
        Alert.alert('Başarılı', 'Bildirimin alındı.');
        setReportReason('');
      } else if (response.status === 401) {
        Alert.alert('Oturum', 'Tekrar giriş yapmalısın.');
      } else {
        Alert.alert('Hata', 'Bildirim gönderilemedi.');
      }
    } catch {
      Alert.alert('Bağlantı hatası', 'Sunucuya ulaşılamadı.');
    } finally {
      setReportingIndex(null);
    }
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 24, gap: 16 }}>
      <Text style={{ fontSize: 26, fontWeight: 'bold' }}>
        SportSync AI
      </Text>
      <Text>Spor ve antrenman sorularını sor.</Text>

      {answers.map((item, index) => (
        <View key={index} style={{ gap: 8 }}>
          <Text style={{ fontWeight: 'bold' }}>Sen</Text>
          <Text>{item.message}</Text>

          <Text style={{ fontWeight: 'bold' }}>AI answer</Text>
          <Text>{item.answer}</Text>
          <TextInput
  placeholder="Bildirim gerekçesini yaz..."
  value={reportReason}
  onChangeText={setReportReason}
  multiline
  maxLength={500}
  style={{
    padding: 12,
    borderWidth: 1,
    borderColor: '#DC2626',
    borderRadius: 8,
  }}
/>

          <TouchableOpacity
            onPress={() => reportAnswer(item, index)}
            disabled={reportingIndex !== null}
            style={{
              alignSelf: 'flex-start',
              borderWidth: 1,
              borderColor: '#DC2626',
              padding: 10,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: '#DC2626' }}>
              {reportingIndex === index ? 'Bildiriliyor...' : 'Bildir (Report)'}
            </Text>
          </TouchableOpacity>
        </View>
      ))}

      <TextInput
        placeholder="Sorunu yaz..."
        value={message}
        onChangeText={setMessage}
        multiline
        style={{ padding: 14, borderWidth: 1, borderRadius: 10 }}
      />

      <TouchableOpacity
        onPress={sendMessage}
        disabled={loading}
        style={{
          backgroundColor: '#2563EB',
          padding: 16,
          borderRadius: 10,
        }}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>
          {loading ? 'Gönderiliyor...' : 'Gönder'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
