
 // serves: REQ-001
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

const API_URL = 'http://10.70.89.135:8000';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState<'email' | 'code' | 'success'>('email');
  const [loading, setLoading] = useState(false);

  async function sendCode() {
    if (!email.trim()) {
      Alert.alert('Uyarı', 'E-posta adresini gir.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/code`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
        }),
      });

      if (!response.ok) {
        Alert.alert('Hata', 'Kod gönderilemedi.');
        return;
      }

      setCode('');
      setStep('code');

      Alert.alert(
        'Başarılı',
        'E-postana gelen 4 haneli doğrulama kodunu gir.'
      );
    } catch {
      Alert.alert('Hata', 'Sunucuya bağlanılamadı.');
    } finally {
      setLoading(false);
    }
  }

  async function verifyCode() {
    if (!/^\d{4}$/.test(code)) {
      Alert.alert('Uyarı', '4 haneli kodu gir.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          code: code,
        }),
      });

      const result = await response.json();

      if (response.ok && result.token) {
        setStep('success');
      } else {
        Alert.alert(
          'Hata',
          result.detail || 'Kod yanlış veya süresi dolmuş.'
        );
      }
    } catch {
      Alert.alert('Hata', 'Sunucuya bağlanılamadı.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SportSync</Text>

      <Text style={styles.subtitle}>
        Spor arkadaşlarınla buluş!
      </Text>

      {step === 'email' && (
        <>
          <TextInput
            style={styles.input}
            placeholder="E-posta adresin"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={email}
            onChangeText={setEmail}
          />

          <TouchableOpacity
            style={styles.button}
            onPress={sendCode}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading
                ? 'Gönderiliyor...'
                : 'Doğrulama Kodu Gönder'}
            </Text>
          </TouchableOpacity>
        </>
      )}

      {step === 'code' && (
        <>
          <Text style={styles.info}>
            {email} adresine gönderilen kodu gir.
          </Text>

          <TextInput
            style={styles.input}
            placeholder="4 haneli kod"
            keyboardType="number-pad"
            maxLength={4}
            value={code}
            onChangeText={setCode}
          />

          <TouchableOpacity
            style={styles.button}
            onPress={verifyCode}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading
                ? 'Kontrol ediliyor...'
                : 'Kodu Doğrula'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setCode('');
              setStep('email');
            }}
          >
            <Text style={styles.link}>
              E-postaya geri dön
            </Text>
          </TouchableOpacity>
        </>
      )}

      {step === 'success' && (
        <>
          <Text style={styles.success}>
            Giriş başarılı! 🎉
          </Text>

          <Text style={styles.info}>
            SportSync'e hoş geldin.
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              setEmail('');
              setCode('');
              setStep('email');
            }}
          >
            <Text style={styles.buttonText}>
              Giriş Ekranına Dön
            </Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#F5F8FF',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2563EB',
  },
  subtitle: {
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 40,
    fontSize: 16,
  },
  input: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
  info: {
    marginBottom: 16,
    textAlign: 'center',
    fontSize: 15,
  },
  link: {
    color: '#2563EB',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 15,
  },
  success: {
    fontSize: 24,
    color: '#15803D',
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 16,
  },
});
