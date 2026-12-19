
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


function FormattedAnswer({ answer }: { answer: string }) {
  return (
    <View style={{ gap: 5 }}>
      {answer.split(/\r?\n/).map((line, index) => {
        if (/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
          return (
            <View
              key={index}
              style={{
                height: 1,
                backgroundColor: '#CBD5E1',
                marginVertical: 8,
              }}
            />
          );
        }

        const heading = line.match(/^#{1,6}\s+(.+)$/);
        const content = heading
          ? heading[1]
          : line.replace(/^\s*[-*]\s+/, '\u2022 ');

        return (
          <Text
            key={index}
            style={{
              fontSize: heading ? 19 : 16,
              fontWeight: heading ? 'bold' : 'normal',
              lineHeight: 24,
              color: '#1E293B',
            }}
          >
            {content.split(/(\*\*.+?\*\*)/g).map((part, i) =>
              part.startsWith('**') && part.endsWith('**') ? (
                <Text key={i} style={{ fontWeight: 'bold' }}>
                  {part.slice(2, -2)}
                </Text>
              ) : (
                <Text key={i}>{part}</Text>
              )
            )}
          </Text>
        );
      })}
    </View>
  );
}

export default function ChatScreen() {
  const { token } = useLocalSearchParams<{ token: string }>();
  const [message, setMessage] = useState('');
  const [answers, setAnswers] = useState<ChatAnswer[]>([]);
  const [loading, setLoading] = useState(false);
  const [aiConsent, setAiConsent] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportingIndex, setReportingIndex] = useState<number | null>(null);

  async function sendMessage() {
    const question = message.trim();
    if (!question || loading) return;

if (!aiConsent) {
  Alert.alert(
    'Onay gerekli',
    'Yapay zekâ hizmetini kullanmadan önce veri paylaşımını onaylamalısın.'
  );
  return;
}

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token || ''}`,
        },
       body: JSON.stringify({
  message: question,
  consent: aiConsent,
}),
      });

      const data = await response.json();

     if (response.status === 403) {
  setAiConsent(false);
  Alert.alert('Onay gerekli', 'Veri paylaşımını onaylamalısın.');
} else if (response.status === 429) {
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
      <Text style={{ color: '#475569', fontWeight: '600' }}>
        Günlük mesaj sınırı: 20 mesaj
      </Text>

      <View
        style={{
          padding: 16,
          borderWidth: 1,
          borderColor: '#CBD5E1',
          borderRadius: 12,
          gap: 12,
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
          Yapay Zekâ ve Gizlilik
        </Text>

        <Text>
          SportSync AI, sorularını yanıtlamak için mesajlarını
          Google Gemini yapay zekâ hizmetine gönderir.
          Mesajların Google tarafından işlenebilir.
          Lütfen kişisel, sağlık veya diğer hassas
          bilgilerini paylaşma.
        </Text>

        <Text>
          Onay vermeden yapay zekâ hizmetini kullanamazsın.
          Diğer SportSync özelliklerini kullanmaya devam
          edebilirsin.
        </Text>

        <TouchableOpacity
          disabled={loading}
          onPress={() => {
            if (aiConsent) {
              setAiConsent(false);
              setMessage('');
            } else {
              setAiConsent(true);
            }
          }}
          style={{
            backgroundColor: aiConsent ? '#64748B' : '#2563EB',
            padding: 14,
            borderRadius: 10,
          }}
        >
          <Text style={{ color: 'white', textAlign: 'center' }}>
            {aiConsent
              ? 'Onayımı Geri Çek'
              : 'Veri Paylaşımını Onaylıyorum'}
          </Text>
        </TouchableOpacity>

        <Text>
          {aiConsent
            ? 'Veri paylaşımı onaylandı.'
            : 'Henüz veri paylaşımına izin verilmedi.'}
        </Text>
      </View>

      {answers.map((item, index) => (
        <View key={index} style={{ gap: 8 }}>
          <Text style={{ fontWeight: 'bold' }}>Sen</Text>
          <Text>{item.message}</Text>

          <Text style={{ fontWeight: 'bold' }}>AI answer</Text>
          <FormattedAnswer answer={item.answer} />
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
disabled={loading || !aiConsent}
        style={{
         backgroundColor: aiConsent ? '#2563EB' : '#94A3B8',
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
