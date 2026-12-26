import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// =========================================================================
// TODO (ADIM 1): Firebase Console > Project Settings > Your apps > Web (</>)
// bölümünden kopyaladığınız firebaseConfig bilgilerini aşağıya yapıştırın.
// =========================================================================
const firebaseConfig = {
  apiKey: "BURAYA_API_KEY",
  authDomain: "BURAYA_AUTH_DOMAIN",
  projectId: "BURAYA_PROJECT_ID",
  storageBucket: "BURAYA_STORAGE_BUCKET",
  messagingSenderId: "BURAYA_SENDER_ID",
  appId: "BURAYA_APP_ID",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

// =========================================================================
// TODO (BONUS 4 - İSTEĞE BAĞLI): Kalıcı Oturum (AsyncStorage Persistence)
// Bu blok eklenmese de uygulama çalışır; eklendiğinde uygulama kapatılıp
// açılsa da kullanıcı oturumu açık kalır ve sarı AsyncStorage uyarısı gider.
//
// 1) Önce terminalde paketi kurun:
//    npx expo install @react-native-async-storage/async-storage
//
// 2) Yukarıdaki `export const auth = getAuth(app);` satırını silip
//    aşağıdaki yapıyı kullanın:
//
// import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
// import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
//
// export const auth = initializeAuth(app, {
//   persistence: getReactNativePersistence(ReactNativeAsyncStorage),
// });
// =========================================================================
