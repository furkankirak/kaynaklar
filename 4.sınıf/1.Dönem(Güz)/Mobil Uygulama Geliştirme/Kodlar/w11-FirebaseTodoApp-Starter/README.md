# BSM 447 - Hafta 11: Firebase Auth & Firestore TodoApp (STARTER v2)

Bu proje 120 dakikalık canlı derste birlikte doldurmak üzere hazırlanmış **başlangıç (Starter)** şablonudur.  
Tüm arayüz (`View`, `TextInput`, `FlatList`, `StyleSheet`) ve temel Firebase importları hazırdır.

## Dersten Önce Hazırlık (İlk 15 Dakika)

1. Klasöre girin ve paketleri kurun:
   ```bash
   cd w11-FirebaseTodoApp-Starter
   npm install
   ```
2. Telefonunuzdaki Expo Go sürümü farklıysa eşitleyin:
   ```bash
   npx expo install expo@latest
   npx expo install --fix
   ```
3. Uygulamayı başlatın ve telefonunuzda **Giriş Ekranı**nın açıldığını doğrulayın:
   ```bash
   npx expo start
   ```

## Çekirdek Canlı Ders Adımları (ADIM 1 – 9)

| Adım | Dosya | Yapılacak İş |
|---|---|---|
| **ADIM 1** | `firebaseConfig.js` | Firebase Console'dan alınan `firebaseConfig` anahtarlarını yapıştırma |
| **ADIM 2** | `App.js` | `onAuthStateChanged` oturum dinleyicisini kurma (`loading: true`) |
| **ADIM 3** | `screens/AuthScreen.js` | `handleRegister` (`createUserWithEmailAndPassword`) |
| **ADIM 4** | `screens/AuthScreen.js` | `handleLogin` (`signInWithEmailAndPassword`) |
| **ADIM 5** | `screens/TodoScreen.js` | `useEffect` — Gerçek zamanlı okuma (`query`, `where`, `onSnapshot`, JS `sort`) |
| **ADIM 6** | `screens/TodoScreen.js` | `handleAddTodo` — Ekleme (`addDoc`) |
| **ADIM 7** | `screens/TodoScreen.js` | `handleToggleTodo` — Güncelleme (`doc`, `updateDoc`) |
| **ADIM 8** | `screens/TodoScreen.js` | `handleDeleteTodo` — Silme (`doc`, `deleteDoc`) |
| **ADIM 9** | `screens/TodoScreen.js` | `handleLogout` — Çıkış (`signOut`) |

## İsteğe Bağlı Bonus Adımlar (BONUS 1 – 5)
*(Bu adımlar eklenmese de uygulama sorunsuz çalışır; derste vakit kalırsa veya ödev olarak tamamlanır.)*

| Bonus | Dosya | Konu | Ek Paket? |
|---|---|---|---|
| **BONUS 1** | `firestore.rules` | Test Mode → `uid` tabanlı gerçek Firestore güvenlik kuralı | Hayır |
| **BONUS 2** | `screens/TodoScreen.js` | Dinamik görev sayacı (`X / Y tamamlandı`) + Silme onayı (`Alert.alert`) | Hayır |
| **BONUS 3** | `screens/TodoScreen.js` | İstemci tarafı filtreleme (Tümü / Bekleyen / Biten) | Hayır |
| **BONUS 4** | `firebaseConfig.js` | Kalıcı oturum (`initializeAuth` + AsyncStorage) | `@react-native-async-storage/async-storage` |
| **BONUS 5** | `screens/TodoScreen.js` | Yerel hatırlatma bildirimi (5 sn sonra bildirim) | `expo-notifications` |
