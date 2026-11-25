
 // serves: REQ-003
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet, Alert
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

const sports = ['Triatlon', 'KoÅŸu', 'YÃ¼zme', 'Futbol', 'Basketbol'];
const ages = ['18-25', '26-35', '36+'];
const API_URL = 'https://aiasd-project-q9rz.onrender.com';

const sportCodes: Record<string, string> = {
  Triatlon: 'triathlon',
  KoÅŸu: 'running',
 'Yüzme': 'swimming',
  Futbol: 'football',
  Basketbol: 'basketball',
};

export default function CreateEventScreen() {
  const router = useRouter();
  const { token } = useLocalSearchParams<{ token: string }>();

  const [sport, setSport] = useState('Triatlon');
  const [date, setDate] = useState('2026-11-07');
  const [time, setTime] = useState('10:00');
  const [location, setLocation] = useState('BakÄ±rkÃ¶y');
  const [age, setAge] = useState('18-25');
  const [created, setCreated] = useState(false);
  const [events, setEvents] = useState<any[]>([]);

async function loadEvents() {
  if (!token) {
    Alert.alert('Hata', 'Ã–nce giriÅŸ yapmalÄ±sÄ±n.');
    return;
  }

  try {
    const response = await fetch(`${API_URL}/events`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      Alert.alert('Hata', 'Etkinlikler yÃ¼klenemedi.');
      return;
    }

    setEvents(result.events || []);
  } catch {
    Alert.alert('Hata', 'Sunucuya baÄŸlanÄ±lamadÄ±.');
  }
}

  async function createEvent() {
  if (!sport || !date.trim() || !time.trim() || !location.trim()) {
    Alert.alert(
      'Eksik bilgi',
      'LÃ¼tfen spor, tarih, saat ve konum alanlarÄ±nÄ± doldurun.'
    );
    return;
  }

  if (!token) {
    Alert.alert('Hata', 'Oturum bulunamadÄ±. Tekrar giriÅŸ yap.');
    return;
  }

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
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      Alert.alert(
        'Hata',
        typeof result.detail === 'string'
          ? result.detail
          : 'Etkinlik oluÅŸturulamadÄ±.'
      );
      return;
    }

    setCreated(true);
    Alert.alert('BaÅŸarÄ±lÄ±', 'Etkinlik sunucuya kaydedildi!');
  } catch {
    Alert.alert('BaÄŸlantÄ± hatasÄ±', 'Sunucuya baÄŸlanÄ±lamadÄ±.');
  }
}

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>SportSync</Text>
      <Text style={styles.subtitle}>Etkinlik OluÅŸtur</Text>

      {created ? (
        <View style={styles.card}>
          <Text style={styles.success}>Etkinlik OluÅŸturuldu âœ“</Text>
          <Text style={styles.detail}>Spor: {sport}</Text>
          <Text style={styles.detail}>Tarih: {date}</Text>
          <Text style={styles.detail}>Saat: {time}</Text>
          <Text style={styles.detail}>Konum: {location}</Text>
          <Text style={styles.detail}>YaÅŸ aralÄ±ÄŸÄ±: {age}</Text>
          <Text style={styles.info}>
            Bu ekran bir prototiptir. Etkinlik henÃ¼z sunucuya kaydedilmez.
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
          <Text style={styles.label}>Spor BranÅŸÄ±</Text>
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
            placeholder="2026-11-07"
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
            placeholder="BakÄ±rkÃ¶y"
          />

          <Text style={styles.label}>YaÅŸ AralÄ±ÄŸÄ±</Text>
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

          <TouchableOpacity style={styles.button} onPress={createEvent}>
            <Text style={styles.buttonText}>Etkinlik OluÅŸtur</Text>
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
        Spor: {event.sport}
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
    </View>
  ))}
</View>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.back}>â† Ana Sayfaya DÃ¶n</Text>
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

