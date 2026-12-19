import { sportLabel } from '../constants/sport-labels';

 // serves: REQ-003
import React, { useRef, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet, Alert
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

const sports = ['Triatlon', 'Koşu', 'Yüzme', 'Futbol', 'Basketbol'];
const ages = ['18-25', '26-35', '36+'];
const API_URL = 'https://aiasd-project-q9rz.onrender.com';

const sportCodes: Record<string, string> = {
  Triatlon: 'triathlon',
  Koşu: 'running',
  Yüzme: 'swimming',
  Futbol: 'football',
  Basketbol: 'basketball',
};

export default function CreateEventScreen() {
  const router = useRouter();
  const { token } = useLocalSearchParams<{ token: string }>();

  const [sport, setSport] = useState('Triatlon');
  const [date, setDate] = useState(() => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
});
  const [time, setTime] = useState('10:00');
  const [location, setLocation] = useState('Bakırköy');
  const [age, setAge] = useState('18-25');
  const [created, setCreated] = useState(false);
  const [creating, setCreating] = useState(false);
  const creatingRef = useRef(false);
  const [events, setEvents] = useState<any[]>([]);
const [reportReasons, setReportReasons] = useState<Record<number, string>>({});
async function loadEvents() {
  try {
   const response = await fetch(`${API_URL}/events`, {
  method: 'GET',
  headers: token
    ? { Authorization: `Bearer ${token}` }
    : {},
});

    const result = await response.json();

    if (!response.ok) {
      Alert.alert('Hata', 'Etkinlikler yüklenemedi.');
      return;
    }

    setEvents(result.events || []);
  } catch {
    Alert.alert('Hata', 'Sunucuya bağlanılamadı.');
  }
}

  async function reportEvent(eventId: number) {
    if (!token) {
      Alert.alert('Uyarı', 'Bildirim yapmak için giriş yapmalısın.');
      return;
    }

    const reason = (reportReasons[eventId] || '').trim();

    if (!reason) {
      Alert.alert('Uyarı', 'Lütfen bildirim gerekçesini yaz.');
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/events/${eventId}/report`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ reason }),
        }
      );

      if (!response.ok) {
        Alert.alert('Hata', 'Bildirim gönderilemedi.');
        return;
      }

      setReportReasons(prev => ({
        ...prev,
        [eventId]: '',
      }));

      Alert.alert('Başarılı', 'Bildirimin alındı.');
    } catch {
      Alert.alert('Hata', 'Sunucuya bağlanılamadı.');
    }
  }

  function confirmBlock(eventId: number) {
    Alert.alert(
      'Kullanıcıyı Engelle',
      'Bu kullanıcının etkinlikleri artık listende görünmeyecek.',
      [
        {
          text: 'Vazgeç',
          style: 'cancel',
        },
        {
          text: 'Engelle',
          style: 'destructive',
          onPress: () => blockUser(eventId),
        },
      ]
    );
  }

  async function blockUser(eventId: number) {
    if (!token) {
      Alert.alert('Uyarı', 'Kullanıcı engellemek için giriş yapmalısın.');
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/events/${eventId}/block`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        Alert.alert(
          'Hata',
          typeof result.detail === 'string'
            ? result.detail
            : 'Kullanıcı engellenemedi.'
        );
        return;
      }

      setEvents([]);
await loadEvents();

Alert.alert('Başarılı', 'Kullanıcı engellendi.');
    } catch {
      Alert.alert('Hata', 'Sunucuya bağlanılamadı.');
    }
  }



  async function createEvent() {
  if (creatingRef.current) return;

  if (!sport || !date.trim() || !time.trim() || !location.trim()) {
    Alert.alert(
      'Eksik bilgi',
      'Lütfen spor, tarih, saat ve konum alanlarını doldurun.'
    );
    return;
  }

  if (!token) {
    Alert.alert('Hata', 'Oturum bulunamadı. Tekrar giriş yap.');
    return;
  }

  creatingRef.current = true;
  setCreating(true);

  try {
    const response = await fetch(`${API_URL}/events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        sport: sportCodes[sport],
        date: date.trim(),
        time: time.trim(),
        location: location.trim(),
        age_range: age,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      Alert.alert(
        'Hata',
        typeof result.detail === 'string'
          ? result.detail
          : 'Etkinlik oluşturulamadı.'
      );
      return;
    }

    setCreated(true);
    Alert.alert('Başarılı', 'Etkinlik sunucuya kaydedildi!');
  } catch {
    Alert.alert('Bağlantı hatası', 'Sunucuya bağlanılamadı.');
  } finally {
    creatingRef.current = false;
    setCreating(false);
  }
}

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>SportSync</Text>
     <Text style={styles.subtitle}>
  {token ? 'Etkinlik Oluştur' : 'Mevcut Etkinlikler'}
</Text>

    {!token ? (
  <Text style={styles.info}>
    Etkinlik oluşturmak için giriş yapmalısın.
  </Text>
) : created ? (
        <View style={styles.card}>
          <Text style={styles.success}>Etkinlik Oluşturuldu ✓</Text>
          <Text style={styles.detail}>Spor: {sport}</Text>
          <Text style={styles.detail}>Tarih: {date}</Text>
          <Text style={styles.detail}>Saat: {time}</Text>
          <Text style={styles.detail}>Konum: {location}</Text>
          <Text style={styles.detail}>Yaş aralığı: {age}</Text>
          <Text style={styles.info}>
           Etkinliğiniz başarıyla sunucuya kaydedildi.
          </Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => setCreated(false)}
          >
            <Text style={styles.buttonText}>Yeni Etkinlik</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.label}>Spor Branşı</Text>
          <View style={styles.options}>
            {sports.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.option,
                  sport === item && styles.selected
                ]}
                onPress={() => setSport(item)}
              >
                <Text style={styles.optionText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Tarih (YYYY-AA-GG)</Text>
          <TextInput
            style={styles.input}
            value={date}
            onChangeText={setDate}
            placeholder="YYYY-AA-GG"
          />

          <Text style={styles.label}>Saat (SS:DD)</Text>
          <TextInput
            style={styles.input}
            value={time}
            onChangeText={setTime}
            placeholder="10:00"
          />

          <Text style={styles.label}>Konum</Text>
          <TextInput
            style={styles.input}
            value={location}
            onChangeText={setLocation}
            placeholder="Bakırköy"
          />

          <Text style={styles.label}>Yaş aralığı</Text>
          <View style={styles.options}>
            {ages.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.option,
                  age === item && styles.selected
                ]}
                onPress={() => setAge(item)}
              >
                <Text style={styles.optionText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={[styles.button, creating && { opacity: 0.6 }]}
            onPress={createEvent}
            disabled={creating}
          >
            <Text style={styles.buttonText}>
              {creating ? 'Kaydediliyor...' : 'Etkinlik Oluştur'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
<View style={styles.card}>
  <Text style={styles.subtitle}>Mevcut Etkinlikler</Text>

  <TouchableOpacity
    style={styles.button}
    onPress={loadEvents}
  >
    <Text style={styles.buttonText}>
      Etkinlikleri Listele
    </Text>
  </TouchableOpacity>

  {events.map((event, index) => (
    <View key={event.id ?? index} style={styles.card}>
      <Text style={styles.detail}>
        Spor: {sportLabel(event.sport)}
      </Text>
      <Text style={styles.detail}>
        Tarih: {event.date}
      </Text>
      <Text style={styles.detail}>
        Saat: {event.time}
      </Text>
      <Text style={styles.detail}>
        Konum: {event.location}
      </Text>
<Text style={styles.detail}>
  Yaş aralığı: {event.age_range}
</Text>
      {token && event.is_owner === false && (
        <View style={{ gap: 10, marginTop: 12 }}>
          <TextInput
            style={styles.input}
            placeholder="Bildirim gerekçesi..."
            value={reportReasons[event.id] || ''}
            maxLength={500}
            multiline
            onChangeText={value =>
              setReportReasons(prev => ({
                ...prev,
                [event.id]: value,
              }))
            }
          />

          <TouchableOpacity
            onPress={() => reportEvent(event.id)}
            style={{
              borderWidth: 1,
              borderColor: '#DC2626',
              padding: 12,
              borderRadius: 8,
            }}
          >
            <Text style={{
              color: '#DC2626',
              textAlign: 'center',
            }}>
              Etkinliği Bildir
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => confirmBlock(event.id)}
            style={{
              backgroundColor: '#DC2626',
              padding: 12,
              borderRadius: 8,
            }}
          >
            <Text style={{
              color: 'white',
              textAlign: 'center',
            }}>
              Kullanıcıyı Engelle
            </Text>
          </TouchableOpacity>
        </View>
      )}

    </View>
  ))}
</View>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.back}>← Ana Sayfaya Dön</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 65,
    backgroundColor: '#F4F8FF'
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1769AA',
    textAlign: 'center'
  },
  subtitle: {
    fontSize: 21,
    textAlign: 'center',
    marginBottom: 25,
    color: '#333'
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 10,
    padding: 12,
    fontSize: 16
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  option: {
    backgroundColor: '#E8F1FF',
    padding: 10,
    borderRadius: 10
  },
  selected: {
    backgroundColor: '#83BEF4',
    borderWidth: 1,
    borderColor: '#1769AA'
  },
  optionText: {
    fontSize: 14,
    color: '#123B61'
  },
  button: {
    backgroundColor: '#1769AA',
    padding: 15,
    borderRadius: 12,
    marginTop: 24
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16
  },
  success: {
    color: '#16803C',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 18
  },
  detail: {
    fontSize: 16,
    marginBottom: 10
  },
  info: {
    fontSize: 13,
    color: '#777',
    marginTop: 12
  },
  back: {
    color: '#1769AA',
    textAlign: 'center',
    marginTop: 12,
    fontSize: 16
  }
});

