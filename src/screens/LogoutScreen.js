import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

export default function LogoutScreen({ navigation }) {
  useEffect(() => {
    // Reset navigation stack to Welcome (simulate logout)
    navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#0b8043" />
      <Text style={styles.text}>Cerrando sesión...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8fafc' },
  text: { marginTop: 12, color: '#0b8043', fontWeight: '700' },
});
