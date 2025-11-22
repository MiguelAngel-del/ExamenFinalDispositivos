import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';

export default function WelcomeScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerRow}>
        <Image source={require('../../assets/Logo Facultad.png')} style={styles.uniLogo} />
        <Image source={require('../../assets/Logo Citien XELA.png')} style={styles.citeinLogo} />
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.eventTitle}>CITEIN - Convención Tecnológica</Text>
        <Text style={styles.eventSub}>17 - 19 de Noviembre, 2025 • Centro de Convenciones</Text>
        <Text style={styles.eventNote}>Entrada libre con registro. Presenta tu QR de asistencia.</Text>
      </View>

      <View style={styles.stickersRow}>
        <Image source={require('../../assets/Stikers (1).png')} style={styles.sticker} />
        <Image source={require('../../assets/Stikers (2).png')} style={styles.sticker} />
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.replace('MainTabs')}>
        <Text style={styles.buttonText}>Ingresar a la app</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: 'center', backgroundColor: '#f8fafc' },
  headerRow: { width: '100%', alignItems: 'center', marginVertical: 12 },
  uniLogo: { width: 100, height: 100, resizeMode: 'contain', marginBottom: 6 },
  citeinLogo: { width: 300, height: 120, resizeMode: 'contain' },
  infoBox: { width: '100%', backgroundColor: '#fff', padding: 16, borderRadius: 8, marginVertical: 12, elevation: 2 },
  eventTitle: { fontSize: 20, fontWeight: '800', color: '#0b8043', marginBottom: 6 },
  eventSub: { color: '#334155', marginBottom: 8 },
  eventNote: { color: '#475569' },
  stickersRow: { flexDirection: 'row', marginTop: 12, gap: 12 },
  sticker: { width: 120, height: 120, resizeMode: 'contain', marginHorizontal: 8 },
  button: { marginTop: 20, backgroundColor: '#0b8043', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: '700' },
});
