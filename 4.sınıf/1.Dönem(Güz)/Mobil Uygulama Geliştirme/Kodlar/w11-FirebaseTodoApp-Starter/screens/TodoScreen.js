import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  SafeAreaView,
  Platform,
  StatusBar,
} from 'react-native';
import { signOut } from 'firebase/auth';
import {
  collection,
  addDoc,
  query,
  where,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';

// =========================================================================
// TODO (BONUS 5 - İSTEĞE BAĞLI): Yerel Bildirim (expo-notifications)
// 1) Önce paketi kurun: npx expo install expo-notifications
// 2) Ardından aşağıdaki import ve handler bloğunu aktif edin:
//
// import * as Notifications from 'expo-notifications';
//
// Notifications.setNotificationHandler({
//   handleNotification: async () => ({
//     shouldShowAlert: true,
//     shouldPlaySound: true,
//     shouldSetBadge: false,
//   }),
// });
// =========================================================================

export default function TodoScreen({ user }) {
  const [text, setText] = useState('');
  const [todos, setTodos] = useState([]);

  // TODO (BONUS 3): Filtreleme state'i ('all' | 'active' | 'completed')
  const [filter, setFilter] = useState('all');

  // =========================================================================
  // TODO (ADIM 5): READ — Gerçek Zamanlı Dinleme (onSnapshot)
  // 1. query(collection(db, 'todos'), where('uid', '==', user.uid))
  // 2. onSnapshot(q, (snapshot) => { ... }) ile belgeleri diziye çevir.
  // 3. list.sort((a, b) => b.createdAt - a.createdAt) ile sırala ve setTodos(list).
  // 4. return unsubscribe;
  // =========================================================================
  useEffect(() => {
    // Canlı derste doldurulacak
  }, [user.uid]);

  // =========================================================================
  // TODO (ADIM 6): CREATE — Yeni Görev Ekleme (addDoc)
  // Alanlar: text, completed: false, uid: user.uid, createdAt: Date.now()
  // (BONUS 5 yapılırsa burada scheduleReminder(text.trim()) çağrılabilir)
  // =========================================================================
  const handleAddTodo = async () => {
    if (!text.trim()) return;
    Alert.alert('Starter', 'ADIM 6: Görev ekleme (addDoc) derste yazılacak.');
  };

  // =========================================================================
  // TODO (ADIM 7): UPDATE — Tamamlandı Durumunu Değiştirme (updateDoc)
  // doc(db, 'todos', item.id) -> { completed: !item.completed }
  // =========================================================================
  const handleToggleTodo = async (item) => {
    Alert.alert('Starter', 'ADIM 7: Görev güncelleme (updateDoc) derste yazılacak.');
  };

  // =========================================================================
  // TODO (ADIM 8): DELETE — Görev Silme (deleteDoc)
  // deleteDoc(doc(db, 'todos', id))
  //
  // TODO (BONUS 2 - B): Silmeden önce Alert.alert ile kullanıcı onayı al:
  // Alert.alert('Görevi Sil', 'Emin misiniz?', [
  //   { text: 'İptal', style: 'cancel' },
  //   { text: 'Sil', style: 'destructive', onPress: async () => { ... } },
  // ]);
  // =========================================================================
  const handleDeleteTodo = async (id) => {
    Alert.alert('Starter', 'ADIM 8: Görev silme (deleteDoc) derste yazılacak.');
  };

  // =========================================================================
  // TODO (ADIM 9): LOGOUT — Oturumu Kapatma (signOut)
  // signOut(auth)
  // =========================================================================
  const handleLogout = () => {
    Alert.alert('Starter', 'ADIM 9: Çıkış yapma (signOut) derste yazılacak.');
  };

  // =========================================================================
  // TODO (BONUS 2 - A): Dinamik Görev Sayacı
  // completedCount = todos.filter((t) => t.completed).length;
  // Header altında `${completedCount} / ${todos.length} tamamlandı` gösterin.
  // =========================================================================
  const completedCount = 0;

  // =========================================================================
  // TODO (BONUS 3): İstemci Tarafı Filtreleme (Yeni Firestore sorgusu yok!)
  // filter === 'active' -> !item.completed
  // filter === 'completed' -> item.completed
  // filter === 'all' -> tümü
  // Not: Bu kısım doldurulmasa da varsayılan olarak tüm `todos` listelenir.
  // =========================================================================
  const filteredTodos = todos;

  // =========================================================================
  // TODO (BONUS 5): 5 Saniye Sonra Yerel Hatırlatma Bildirimi Fonksiyonu
  // const scheduleReminder = async (taskText) => { ... }
  // =========================================================================

  return (
    <SafeAreaView style={styles.container}>
      {/* Üst Bilgi ve Çıkış */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Görevlerim</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
          {/* TODO (BONUS 2 - A): Görev sayacını göstermek için yorumu açın:
          <Text style={styles.counterText}>
            {completedCount} / {todos.length} tamamlandı
          </Text>
          */}
        </View>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Çıkış</Text>
        </TouchableOpacity>
      </View>

      {/* Görev Ekleme Alanı */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Yeni görev yaz..."
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity style={styles.addBtn} onPress={handleAddTodo}>
          <Text style={styles.addBtnText}>Ekle</Text>
        </TouchableOpacity>
      </View>

      {/* TODO (BONUS 3): Filtreleme Sekmeleri — eklemek için yorumu kaldırın:
      <View style={styles.filterRow}>
        {[
          { key: 'all', label: 'Tümü' },
          { key: 'active', label: 'Bekleyen' },
          { key: 'completed', label: 'Biten' },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.filterBtn, filter === tab.key && styles.filterBtnActive]}
            onPress={() => setFilter(tab.key)}
          >
            <Text style={[styles.filterText, filter === tab.key && styles.filterTextActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      */}

      {/* Görev Listesi */}
      <FlatList
        data={filteredTodos}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Henüz görev yok.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <TouchableOpacity
              style={styles.todoTextContainer}
              onPress={() => handleToggleTodo(item)}
            >
              <Text
                style={[
                  styles.todoText,
                  item.completed && styles.completedText,
                ]}
              >
                {item.completed ? '☑ ' : '☐ '}
                {item.text}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => handleDeleteTodo(item.id)}>
              <Text style={styles.deleteText}>Sil</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#e2e8f0',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  userEmail: {
    fontSize: 13,
    color: '#64748b',
  },
  counterText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2563eb',
    marginTop: 2,
  },
  logoutBtn: {
    backgroundColor: '#ef4444',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  inputRow: {
    flexDirection: 'row',
    padding: 16,
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
  },
  addBtn: {
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  addBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 12,
    gap: 8,
  },
  filterBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#e2e8f0',
    alignItems: 'center',
  },
  filterBtnActive: {
    backgroundColor: '#2563eb',
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },
  filterTextActive: {
    color: '#fff',
  },
  todoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  todoTextContainer: {
    flex: 1,
  },
  todoText: {
    fontSize: 16,
    color: '#1e293b',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#94a3b8',
  },
  deleteText: {
    color: '#ef4444',
    fontWeight: 'bold',
    marginLeft: 12,
  },
  emptyText: {
    textAlign: 'center',
    color: '#94a3b8',
    marginTop: 40,
    fontSize: 15,
  },
});
