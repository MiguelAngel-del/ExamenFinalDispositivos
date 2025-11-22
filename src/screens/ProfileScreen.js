import React, { useContext, useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Platform, BackHandler } from 'react-native';
import { AppContext } from '../context/AppContext';

export default function ProfileScreen({ navigation }) {
  const { profile, setProfile } = useContext(AppContext);
  const [nombre, setNombre] = useState(profile.nombre || '');
  const [carnet, setCarnet] = useState(profile.carnet || '');
  const [carrera, setCarrera] = useState(profile.carrera || '');

  useEffect(() => {
    setNombre(profile.nombre || '');
    setCarnet(profile.carnet || '');
    setCarrera(profile.carrera || '');
  }, [profile]);

  async function save() {
    const nn = (nombre || '').trim();
    const ca = (carnet || '').trim();
    const ca2 = (carrera || '').trim();
    if (!nn || !ca || !ca2) {
      Alert.alert('Error', 'Completa todos los campos');
      return;
    }
    try {
      await setProfile({ nombre: nn, carnet: ca, carrera: ca2 });
      Alert.alert('Guardado', 'Datos guardados correctamente');
      navigation.navigate('QR');
    } catch (e) {
      console.warn('Error saving profile', e);
      Alert.alert('Error', 'No se pudieron guardar los datos');
    }
  }

  async function goToQR() {
    const nn = (nombre || '').trim();
    const ca = (carnet || '').trim();
    const ca2 = (carrera || '').trim();
    if (!nn || !ca || !ca2) {
      Alert.alert('Error', 'Completa todos los campos antes de ver el QR');
      return;
    }
    // If inputs differ from saved profile, update first so persistence happens
    try {
      if (nn !== (profile.nombre || '') || ca !== (profile.carnet || '') || ca2 !== (profile.carrera || '')) {
        await setProfile({ nombre: nn, carnet: ca, carrera: ca2 });
      }
      navigation.navigate('QR');
    } catch (e) {
      console.warn('Error saving profile before QR', e);
      Alert.alert('Error', 'No se pudieron guardar los datos');
    }
  }

  async function closeApp() {
    const nn = (nombre || '').trim();
    const ca = (carnet || '').trim();
    const ca2 = (carrera || '').trim();
    if (!nn || !ca || !ca2) {
      Alert.alert('Error', 'Completa todos los campos antes de cerrar la app');
      return;
    }
    try {
      // ensure profile persisted before exit
      await setProfile({ nombre: nn, carnet: ca, carrera: ca2 });
    } catch (e) {
      console.warn('Error saving before exit', e);
    }
    if (Platform.OS === 'android') {
      BackHandler.exitApp();
    } else {
      Alert.alert('Atención', 'En iOS no es posible cerrar la app programáticamente. Usa el Home para salir.');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nombre completo</Text>
      <TextInput style={styles.input} value={nombre} onChangeText={setNombre} placeholder="Juan Pérez" />

      <Text style={styles.label}>Carnet</Text>
      <TextInput style={styles.input} value={carnet} onChangeText={setCarnet} placeholder="20201234" />

      <Text style={styles.label}>Carrera</Text>
      <TextInput style={styles.input} value={carrera} onChangeText={setCarrera} placeholder="Ingeniería en Sistemas" />

      <View style={{ marginTop: 12 }}>
        <TouchableOpacity style={styles.primaryBtn} onPress={save}>
          <Text style={styles.primaryBtnText}>Guardar</Text>
        </TouchableOpacity>
      </View>

      <View style={{ marginTop: 12 }}>
        <TouchableOpacity style={styles.secondaryBtn} onPress={goToQR}>
          <Text style={styles.secondaryBtnText}>Mi QR de Asistencia</Text>
        </TouchableOpacity>
      </View>

      <View style={{ marginTop: 12 }}>
        <TouchableOpacity style={styles.exitBtn} onPress={closeApp}>
          <Text style={styles.exitBtnText}>Cerrar aplicación</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1, backgroundColor: '#f8fafc' },
  label: { fontWeight: '700', marginTop: 8, color: '#0b8043' },
  input: { borderWidth: 1, borderColor: '#e5e7eb', padding: 12, borderRadius: 8, marginTop: 6, backgroundColor: '#fff' },
  primaryBtn: { backgroundColor: '#0b8043', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '700' },
  secondaryBtn: { backgroundColor: '#fff', paddingVertical: 12, borderRadius: 8, alignItems: 'center', borderWidth: 1, borderColor: '#e5e7eb' },
  secondaryBtnText: { color: '#0b8043', fontWeight: '700' },
  exitBtn: { backgroundColor: '#ef4444', paddingVertical: 12, borderRadius: 8, alignItems: 'center' , marginTop: 8},
  exitBtnText: { color: '#fff', fontWeight: '700' },
});
