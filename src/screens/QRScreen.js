import React, { useContext, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { AppContext } from '../context/AppContext';
import { useNavigation } from '@react-navigation/native';

export default function QRScreen() {
  const { profile } = useContext(AppContext);
  const navigation = useNavigation();

  const payload = useMemo(() => JSON.stringify({ nombre: profile.nombre || '', carnet: profile.carnet || '', carrera: profile.carrera || '' }), [profile]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi QR de Asistencia</Text>
      {profile && profile.nombre ? (
        <View style={styles.qrBox}>
          <QRCode value={payload} size={220} />
          <Text style={styles.small}>{profile.nombre}</Text>
          <Text style={styles.small}>{profile.carnet} • {profile.carrera}</Text>

          <View style={{ marginTop: 18, alignItems: 'center' }}>
            <TouchableOpacity
              onPress={() => navigation.navigate('AttendanceView', { payload })}
              style={styles.scanButton}
            >
              <Text style={styles.scanButtonText}>Ver como si se hubiera escaneado</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <Text>Completa tu perfil para generar el QR.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, alignItems: 'center' },
  title: { fontSize: 20, fontWeight: '800', marginBottom: 12 },
  qrBox: { alignItems: 'center' },
  small: { marginTop: 8, color: '#334155' },
  payloadBox: { marginTop: 14, backgroundColor: '#f1f5f9', padding: 10, borderRadius: 8, width: 320 },
  payloadLabel: { fontSize: 12, color: '#475569', marginBottom: 6, fontWeight: '700' },
  payloadText: { fontFamily: 'monospace', color: '#0f172a' },
  scanButton: { backgroundColor: '#0b8043', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8 },
  scanButtonText: { color: '#fff', fontWeight: '700' },
});
