
 // serves: REQ-003
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet, Alert
} from 'react-native';
import { useRouter } from 'expo-router';

const sports = ['Triatlon', 'Koşu', 'Yüzme', 'Futbol', 'Basketbol'];
const ages = ['18-25', '26-35', '36+'];

export default function CreateEventScreen() {
  const router = useRouter();

  const [sport, setSport] = useState('Triatlon');
  const [date, setDate] = useState('2026-11-07');
  const [time, setTime] = useState('10:00');
  const [location, setLocation] = useState('Bakırköy');
  const [age, setAge] = useState('18-25');
  const [created, setCreated] = useState(false);

  function createEvent() {
    if (!sport || !date.trim() || !time.trim() || !location.trim()) {
      Alert.alert('Eksik bilgi', 'Lütfen spor, tarih, saat ve konum alanlarını doldurun.');
      return;
    }
    setCreated(true);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>SportSync</Text>
      <Text style={styles.subtitle}>Etkinlik Oluştur</Text>

      {created ? (
        <View style={styles.card}>
          <Text style={styles.success}>Etkinlik Oluşturuldu ✓</Text>
          <Text style={styles.detail}>Spor: {sport}</Text>
          <Text style={styles.detail}>Tarih: {date}</Text>
          <Text style={styles.detail}>Saat: {time}</Text>
          <Text style={styles.detail}>Konum: {location}</Text>
          <Text style={styles.detail}>Yaş aralığı: {age}</Text>
          <Text style={styles.info}>
            Bu ekran bir prototiptir. Etkinlik henüz sunucuya kaydedilmez.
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
            placeholder="Bakırköy"
          />

          <Text style={styles.label}>Yaş Aralığı</Text>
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
            <Text style={styles.buttonText}>Etkinlik Oluştur</Text>
          </TouchableOpacity>
        </View>
      )}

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
