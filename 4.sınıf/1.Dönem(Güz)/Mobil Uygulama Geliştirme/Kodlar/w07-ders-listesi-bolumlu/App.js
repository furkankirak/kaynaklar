import { SectionList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const COURSES = [
  { id: '1', name: 'Algoritmalar', credits: 6, type: 'Zorunlu' },
  { id: '2', name: 'Veri Yapıları', credits: 6, type: 'Zorunlu' },
  { id: '3', name: 'Veritabanı Yönetim Sistemleri', credits: 5, type: 'Zorunlu' },
  { id: '4', name: 'İşletim Sistemleri', credits: 5, type: 'Zorunlu' },
  { id: '5', name: 'Bilgisayar Ağları', credits: 5, type: 'Zorunlu' },
  { id: '6', name: 'Yazılım Mühendisliği', credits: 5, type: 'Zorunlu' },
  { id: '7', name: 'Mobil Uygulama Geliştirme', credits: 5, type: 'Seçmeli' },
  { id: '8', name: 'Web Programlama', credits: 5, type: 'Seçmeli' },
  { id: '9', name: 'Yapay Zekâ', credits: 5, type: 'Seçmeli' },
  { id: '10', name: 'Görüntü İşleme', credits: 4, type: 'Seçmeli' },
  { id: '11', name: 'Bulut Bilişim', credits: 4, type: 'Seçmeli' },
  { id: '12', name: 'Siber Güvenlik', credits: 4, type: 'Seçmeli' },
];

// Aynı veri, türe göre iki bölüm: [{ title, data: [...] }, ...]
const SECTIONS = ['Zorunlu', 'Seçmeli'].map((type) => ({
  title: type,
  data: COURSES.filter((course) => course.type === type),
}));

export default function CourseList() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Derslerim</Text>
        
        <SectionList
          sections={SECTIONS}

          renderItem={({ item }) => (
            <View style={styles.row}>
              <Text style={styles.rowTitle}>{item.name}</Text>
              <Text style={styles.rowMeta}>
                {item.credits} AKTS · {item.type}
              </Text>
            </View>
          )}

          keyExtractor={(item) => item.id}

          renderSectionHeader={({ section }) => (
            <Text style={styles.sectionHeader}>
              {section.title} ({section.data.length})
            </Text>
          )}
          
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          stickySectionHeadersEnabled
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// STİLLER (HAZIR – DOKUNMAYIN)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0f172a',
    padding: 16,
  },
  row: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  rowTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  rowMeta: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
  },
  separator: {
    height: 1,
    marginLeft: 16,
    backgroundColor: '#e2e8f0',
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    fontSize: 13,
    color: '#475569',
  },
  empty: {
    padding: 32,
    textAlign: 'center',
    color: '#94a3b8',
  },
  sectionHeader: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    fontSize: 13,
    fontWeight: '700',
    color: '#1e40af',
    backgroundColor: '#dbeafe',
  },
});
