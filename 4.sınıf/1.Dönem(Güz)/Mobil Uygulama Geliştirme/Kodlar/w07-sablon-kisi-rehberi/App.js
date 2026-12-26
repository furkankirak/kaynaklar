import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

// seed: her seferinde aynı kişiler · nat=tr: Türkçe adlar · COUNT: 50 → 1000 → 5000 deneyin
const COUNT = 500;
const API_URL = `https://randomuser.me/api/?results=${COUNT}&seed=bsm447&nat=tr`;

export default function App() {
  // 1. DURUM (STATE)
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. VERİYİ ÇEK
  const loadUsers = async () => {

    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if(!response.ok) {
        throw new Error(`Sunucu hatası: ${response.status}`);
      }
      const json = await response.json();
      setUsers(json.results);

    } catch (e) {
        console.log(e);
        setError('Kişiler yüklenemedi. İnterneti kontrol edin.');
    } finally {
      setLoading(false);
    }
  };

  useEffect( () => {
    loadUsers();
  }, []);

  // 3. EKRAN
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Kişi Rehberi</Text>
        { loading && <ActivityIndicator size="large" color="#2563eb" style={styles.loader}/> }

        {error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
            <Pressable style={styles.retry}>
              <Text style={styles.retryText}>Tekrar dene</Text>
            </Pressable>
          </View>
        )}


        { !loading && !error && (
          <FlatList
            data={users}
            keyExtractor={ (item) => item.login.uuid}
            renderItem={ ({item}) => (
              <View style={styles.row}>
                <Image source={ {uri: item.picture.large} } style={styles.avatar} />

                <View style={styles.rowText}>
                  <Text style={styles.name}>
                  { item.name.first } {item.name.last}
                  </Text>
                  <Text style={styles.detail}>
                  {item.location.city} {item.email}
                  </Text>
                </View>
              </View>
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            ListHeaderComponent={<Text style={styles.info}>{users.length} kişi</Text>}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// 4. STİLLER (HAZIR – DOKUNMAYIN)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0f172a',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  placeholder: {
    padding: 32,
    textAlign: 'center',
    color: '#94a3b8',
  },
  loader: {
    marginTop: 40,
  },
  info: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    fontSize: 13,
    color: '#475569',
  },
  errorBox: {
    margin: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#fef2f2',
  },
  errorText: {
    color: '#b91c1c',
    textAlign: 'center',
  },
  retry: {
    marginTop: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#b91c1c',
  },
  retryText: {
    color: '#fff',
    fontWeight: '700',
  },
  search: {
    height: 44,
    marginHorizontal: 16,
    marginBottom: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#e2e8f0',
  },
  rowText: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  detail: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
  },
  separator: {
    height: 1,
    marginLeft: 76,
    backgroundColor: '#e2e8f0',
  },
  empty: {
    padding: 32,
    textAlign: 'center',
    color: '#94a3b8',
  },
  sortButton: {
    marginHorizontal: 16,
    marginBottom: 8,
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: '#e0e7ff',
  },
  sortText: {
    color: '#3730a3',
    fontWeight: '700',
  },
});
