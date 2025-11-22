import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';

export default function AttendanceView({ route }) {
  const payload = route.params?.payload ? JSON.parse(route.params.payload) : null;

  if (!payload) {
    return (
      <View style={styles.empty}>
        <Text style={{ color: '#475569' }}>No hay datos para mostrar.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={require('../../assets/Logo Facultad.png')} style={styles.uniLogo} />
      <View style={styles.card}>
        <Text style={styles.title}>Comprobante de Asistencia</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Nombre</Text>
          <Text style={styles.value}>{payload.nombre}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Carnet</Text>
          <Text style={styles.value}>{payload.carnet}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Carrera</Text>
          <Text style={styles.value}>{payload.carrera}</Text>
        </View>

        <Text style={styles.footer}>CITEIN • Convención Tecnológica</Text>
      </View>

      <Image source={require('../../assets/Logo Citien XELA.png')} style={styles.citeinLogo} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: 'center', backgroundColor: '#f8fafc' },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  uniLogo: { width: 96, height: 96, resizeMode: 'contain', marginBottom: 12 },
  citeinLogo: { width: 140, height: 60, resizeMode: 'contain', marginTop: 16 },
  card: { width: '100%', backgroundColor: '#fff', borderRadius: 12, padding: 18, shadowColor: '#000', shadowOpacity: 0.03, elevation: 3 },
  title: { fontSize: 18, fontWeight: '800', color: '#0b8043', marginBottom: 12, textAlign: 'center' },
  row: { marginBottom: 12 },
  label: { color: '#64748b', fontWeight: '700', marginBottom: 4 },
  value: { fontSize: 16, color: '#0f172a' },
  footer: { marginTop: 10, textAlign: 'center', color: '#94a3b8', fontSize: 12 },
});
