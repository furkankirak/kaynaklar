import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebaseConfig';

import AuthScreen from './screens/AuthScreen';
import TodoScreen from './screens/TodoScreen';

export default function App() {
  const [user, setUser] = useState(null);
  // Starter açılır açılmaz AuthScreen'i test edebilmek için başlangıçta false.
  // ADIM 2'yi yazarken bunu true yapacağız.
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // =======================================================================
    // TODO (ADIM 2): Oturum Dinleyicisi (onAuthStateChanged)
    // 1. Yukarıdaki loading başlangıç değerini true yapın.
    // 2. onAuthStateChanged(auth, (currentUser) => { ... }) dinleyicisini kurun.
    // 3. İçeride setUser(currentUser) ve setLoading(false) çağırın.
    // 4. Bileşen kapanırken dinleyiciyi temizlemek için `return unsubscribe;` yazın.
    // =======================================================================
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return user ? <TodoScreen user={user} /> : <AuthScreen />;
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
