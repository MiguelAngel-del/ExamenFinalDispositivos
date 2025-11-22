import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

export default function AppHeader({ navigation, route, options, back }) {
  const title = options.title || route.name;

  function goWelcome() {
    // Reset navigation to Welcome screen
    navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
  }

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {back ? (
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backText}>{'◀'}</Text>
          </TouchableOpacity>
        ) : null}
        <Image source={require('../../assets/Logo Facultad.png')} style={styles.uniLogo} />
      </View>

      <Text numberOfLines={1} style={styles.title}>{title}</Text>

      <View style={styles.right}>
        <TouchableOpacity onPress={goWelcome} style={styles.exitBtn}>
          <Text style={styles.exitText}>Salir</Text>
        </TouchableOpacity>
        <Image source={require('../../assets/Logo Citien XELA.png')} style={styles.citeinLogo} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { height: 64, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#e6e6e6', paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center' },
  left: { flexDirection: 'row', alignItems: 'center', width: 120 },
  uniLogo: { width: 44, height: 44, resizeMode: 'contain', marginLeft: 6 },
  citeinLogo: { width: 90, height: 40, resizeMode: 'contain', marginLeft: 8 },
  title: { flex: 1, textAlign: 'center', fontWeight: '700', color: '#0b8043' },
  right: { width: 140, alignItems: 'flex-end', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center' },
  backBtn: { padding: 6, marginRight: 6 },
  backText: { fontSize: 18, color: '#0b8043' },
  exitBtn: { marginRight: 8, paddingVertical: 4, paddingHorizontal: 8, backgroundColor: '#0b8043', borderRadius: 6 },
  exitText: { color: '#fff', fontWeight: '700' },
});
