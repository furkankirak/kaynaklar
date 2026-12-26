import { Pressable, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

// BU SAYIYI DEĞİŞTİREREK DENEYİN: 100 -> 1000 -> 5000
const COUNT = 6000;
const DATA = Array.from({ length: COUNT }, (_, i) => ({ id: String(i + 1), title: `Ürün ${i + 1}` }));

const drawnRows = new Set(); // Çizilen satırlar (yalnızca bu deney için)

function Row({ title }) {
  drawnRows.add(title); // Aynı satır yeniden çizilirse iki kez sayılmaz
  return (
    <View style={styles.row}>
      <Text>{title}</Text>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Pressable style={styles.button} onPress={() => console.log('Çizilen satır:', drawnRows.size)}>
          <Text style={styles.buttonText}>Kaç satır çizildi?</Text>
        </Pressable>

        <FlatList
          data={DATA}
          renderItem={ ({item}) => <Row title={item.title} /> }
          keyExtractor={ (item) => item.id}

        />
      
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  button: {
    margin: 12,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#2563eb',
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
  },
  row: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
});
