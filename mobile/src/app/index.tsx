
 // serves: REQ-001
 // serves: REQ-002

import React, { useState, useEffect } from 'react';import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
    ScrollView,
  Linking,
} from 'react-native';
import { useRouter } from 'expo-router';

const API_URL = 'https://aiasd-project-q9rz.onrender.com';

const sportNames: Record<string, string> = {
  football: '⚽ Futbol',
  basketball: '🏀 Basketbol',
  running: '🏃 Koşu',
  swimming: '🏊 Yüzme',
  triathlon: '🚴 Triatlon',
};
export default function SportSync() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [loggedInEmail, setLoggedInEmail] = useState('');
  const [token, setToken] = useState('');
  const [sports, setSports] = useState<string[]>([]);
  const [sportsLoading, setSportsLoading] = useState(true);
  const [sportsError, setSportsError] = useState(false);

  const [selectedSport, setSelectedSport] = useState('');
  const [step, setStep] = useState<'email' | 'code' | 'home'>('home');
  const [loading, setLoading] = useState(false);
useEffect(() => {
  loadSports('');
}, []);

function openCreateEvent() {
  if (!token) {
    setStep('email');
    return;
  }

  router.push({
    pathname: '/create-event',
    params: { token },
  });
}

  async function sendCode() {
    if (!email.trim()) {
      Alert.alert('Uyarı', 'E-posta adresini gir.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });

      const result = await response.json();

      if (!response.ok) {
        Alert.alert('Hata', result.detail || 'Kod gönderilemedi.');
        return;
      }

      setCode('');
      setStep('code');
      Alert.alert('Başarılı', 'E-postana gelen 4 haneli kodu gir.');
    } catch {
      Alert.alert('Hata', 'Sunucuya bağlanılamadı.');
    } finally {
      setLoading(false);
    }
  }

  async function verifyCode(
  loginEmail: string = email,
  loginCode: string = code
) {
    if (!/^\d{4}$/.test(loginCode)) {
      Alert.alert('Uyarı', '4 haneli kodu gir.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
  email: loginEmail.trim(),
  code: loginCode,
}),
      });

      const result = await response.json();

      if (!response.ok || !result.token) {
        Alert.alert('Hata', result.detail || 'Kod yanlış veya süresi dolmuş.');
        return;
      }

      const sessionToken = result.token;

      const meResponse = await fetch(`${API_URL}/auth/me`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${sessionToken}`,
        },
      });

      const meResult = await meResponse.json();

      if (!meResponse.ok) {
        Alert.alert(
          'Hata',
          meResult.detail || 'Oturum doğrulanamadı.'
        );
        return;
      }

      setLoggedInEmail(meResult.email);
      setToken(sessionToken);
      setStep('home');

      await loadSports(sessionToken);
    } catch {
      Alert.alert('Hata', 'Sunucuya bağlanılamadı.');
    } finally {
      setLoading(false);
    }
  }
async function demoLogin() {
  const reviewEmail =
    process.env.EXPO_PUBLIC_REVIEW_EMAIL || '';

  const reviewCode =
    process.env.EXPO_PUBLIC_REVIEW_CODE || '';

  if (!reviewEmail || !/^\d{4}$/.test(reviewCode)) {
    Alert.alert('Hata', 'Demo hesabı yapılandırılmamış.');
    return;
  }

  await verifyCode(reviewEmail, reviewCode);
}
  async function loadSports(sessionToken: string) {
    setSportsLoading(true);
    setSportsError(false);

    try {
      const response = await fetch(`${API_URL}/sports`, {
        method: 'GET',
        headers: sessionToken
          ? { Authorization: `Bearer ${sessionToken}` }
          : {},
      });

      const result = await response.json();

      if (!response.ok || !Array.isArray(result.sports) || !result.sports.length) {
        throw new Error('Sports unavailable');
      }

      setSports(result.sports);
    } catch {
      setSportsError(true);
    } finally {
      setSportsLoading(false);
    }
  }

  async function deleteAccount() {
    if (!token || loading) return;

    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/auth/account`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok || result.success !== true) {
        Alert.alert(
          'Hata',
          'Hesabınız silinemedi. Tekrar deneyin.'
        );
        return;
      }

      logout();

      Alert.alert(
        'Hesap silindi',
        'Hesabınız ve uygulamada tutulan hesap verileriniz silindi.'
      );
    } catch {
      Alert.alert(
        'Bağlantı hatası',
        'Hesap silme işlemi doğrulanamadı.'
      );
    } finally {
      setLoading(false);
    }
  }

  function confirmDeleteAccount() {
    Alert.alert(
      'Hesabımı Sil',
      'Hesabınız, oluşturduğunuz etkinlikler ve chatbot bildirimleriniz silinecektir. Bu işlem geri alınamaz.',
      [
        {
          text: 'Vazgeç',
          style: 'cancel',
        },
        {
          text: 'Hesabımı Sil',
          style: 'destructive',
          onPress: deleteAccount,
        },
      ]
    );
  }


  function logout() {
    setEmail('');
    setCode('');
    setLoggedInEmail('');
    setToken('');
    setSports([]);
    setSelectedSport('');
    setStep('home');
loadSports('');
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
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
{!token && step === 'email' && (
  <TouchableOpacity
    style={styles.button}
    onPress={demoLogin}
    disabled={loading}
  >
    <Text style={styles.buttonText}>
      Demo
    </Text>
  </TouchableOpacity>
)}
{step !== 'home' && (
  
  <TouchableOpacity
    style={styles.logoutButton}
    disabled={loading}
    onPress={() => {
      setCode('');
      setStep('home');
    }}
  >
    <Text style={styles.buttonText}>
      Misafir Olarak Devam Et
    </Text>
  </TouchableOpacity>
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
            onPress={() => verifyCode()}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading
                ? 'Kontrol ediliyor...'
                : 'Kodu Doğrula'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setStep('email')}
          >
            <Text style={styles.link}>
              E-postaya geri dön
            </Text>
          </TouchableOpacity>
        </>
      )}

      {step === 'home' && (
        <>
          <Text style={styles.success}>
  {token ? 'Giriş başarılı!' : 'SportSync’e hoş geldin!'}
</Text>

<Text style={styles.info}>
  {token
    ? `Giriş yapan: ${loggedInEmail}`
    : 'Misafir olarak devam ediyorsun.'}
</Text>

          <Text style={styles.sectionTitle}>
            Spor Branşları
          </Text>

          {sportsLoading && (
            <ActivityIndicator
              size="large"
              color="#2563EB"
            />
          )}

          {sportsLoading && (
            <Text style={styles.info}>
              Sporlar yükleniyor...
            </Text>
          )}

          {sportsError && (
            <Text style={styles.info}>
              Sporlar yüklenemedi. Tekrar deneyin.
            </Text>
          )}

          {sports.map((sport) => (
            <TouchableOpacity
              key={sport}
              style={[
                styles.sportCard,
                selectedSport === sport &&
                  styles.selectedCard,
              ]}
              onPress={() => setSelectedSport(sport)}
            >
              <Text style={styles.sportText}>
                {sportNames[sport] || sport}
              </Text>
            </TouchableOpacity>
          ))}

          {selectedSport !== '' && (
            <Text style={styles.selectedText}>
              Seçilen branş:{' '}
              {sportNames[selectedSport] ||
                selectedSport}
            </Text>
          )}
{selectedSport !== '' && (
  <TouchableOpacity
    style={styles.button}
    onPress={() =>
      router.push({
        pathname: '/agenda',
        params: { sport: selectedSport },
      })
    }
  >
    <Text style={styles.buttonText}>
      Ajandayı Gör
    </Text>
  </TouchableOpacity>
)}
          <TouchableOpacity
            style={styles.refreshButton}
            onPress={() => loadSports(token)}
            disabled={sportsLoading}
          >
            <Text style={styles.buttonText}>
              Sporları Yenile
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={openCreateEvent}
          >
            <Text style={styles.buttonText}>
              + Etkinlik Oluştur
            </Text>
          </TouchableOpacity>
<TouchableOpacity
  style={styles.button}
  onPress={() =>
    router.push({
      pathname: '/create-event',
      params: { token },
    })
  }
>
  <Text style={styles.buttonText}>
    Etkinlikleri Görüntüle
  </Text>
</TouchableOpacity>
<TouchableOpacity
  style={styles.button}
  onPress={() => {
    if (!token) {
      setStep('email');
      return;
    }

    router.push({
      pathname: '/chat',
      params: { token },
    });
  }}
>
  <Text style={styles.buttonText}>
    SportSync AI - Spor Asistanı
  </Text>
</TouchableOpacity>
          <TouchableOpacity
  style={styles.logoutButton}
  onPress={() => {
    if (token) {
      logout();
    } else {
      setStep('email');
    }
  }}
>
  <Text style={styles.buttonText}>
    {token ? 'Çıkış Yap' : 'Giriş Yap'}
  </Text>
</TouchableOpacity>
    
{token !== '' && (
  <TouchableOpacity
    style={styles.deleteButton}
    onPress={confirmDeleteAccount}
    disabled={loading}
  >
    <Text style={styles.buttonText}>
      Hesabımı Sil
        </Text>
  </TouchableOpacity>
)}
        </>
      )}

      <TouchableOpacity
        onPress={async () => {
          try {
            await Linking.openURL(
              'https://aiasd-project-q9rz.onrender.com/web/privacy.html'
            );
          } catch {
            Alert.alert(
              'Hata',
              'Gizlilik politikası açılamadı.'
            );
          }
        }}
      >
        <Text style={styles.link}>
          Gizlilik Politikası
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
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
    marginBottom: 35,
    fontSize: 16,
  },
  input: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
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
  info: {
    marginBottom: 18,
    textAlign: 'center',
  },
  link: {
    color: '#2563EB',
    textAlign: 'center',
    marginTop: 20,
  },
  success: {
    fontSize: 22,
    color: '#15803D',
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 18,
    color: '#1E293B',
  },
  sportCard: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  selectedCard: {
    borderColor: '#2563EB',
    backgroundColor: '#DBEAFE',
  },
  sportText: {
    fontSize: 18,
    fontWeight: '500',
  },
  selectedText: {
    fontSize: 16,
    color: '#2563EB',
    textAlign: 'center',
    marginVertical: 18,
  },
  refreshButton: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 12,
    marginTop: 15,
  },
  
 logoutButton: {
    backgroundColor: '#64748B',
    padding: 15,
    borderRadius: 12,
    marginTop: 12,
  },

  deleteButton: {
    backgroundColor: '#DC2626',
    padding: 15,
    borderRadius: 12,
    marginTop: 12,
  },
});
