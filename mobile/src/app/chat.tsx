import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

// serves: REQ-009
const API_URL = 'https://aiasd-project-q9rz.onrender.com';

export default function ChatScreen() {
  const { token } = useLocalSearchParams<{ token: string }>();
  const [message, setMessage] = useState('');
  const [answers, setAnswers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!message.trim() || loading) return;
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token || ''}`,
        },
        body: JSON.stringify({ message: message.trim() }),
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
        setAnswers(prev => [...prev, String(data.answer || '')]);
        setMessage('');
      }
    } catch {
      Alert.alert('Bağlantı hatası', 'Sunucuya ulaşılamadı.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 24, gap: 16 }}>
      <Text style={{ fontSize: 26, fontWeight: 'bold' }}>SportSync AI</Text>
      <Text>Spor ve antrenman sorularını sor.</Text>
      {answers.map((answer, index) => (
        <View key={index}>
          <Text style={{ fontWeight: 'bold' }}>AI answer</Text>
          <Text>{answer}</Text>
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
        style={{ backgroundColor: '#2563EB', padding: 16, borderRadius: 10 }}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>
          {loading ? 'Gönderiliyor...' : 'Gönder'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

