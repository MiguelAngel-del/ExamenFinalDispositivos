import React, { useEffect, useState, useContext } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, ScrollView, StyleSheet } from 'react-native';
import { getEventById } from '../services/eventsService';
import { AppContext } from '../context/AppContext';

export default function EventDetailScreen({ route }) {
  const { id } = route.params || {};
  const [event, setEvent] = useState(null);
  const { favorites, toggleFavorite } = useContext(AppContext);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const e = await getEventById(id);
        if (mounted) setEvent(e);
      } catch (err) {
        console.warn('[EventDetailScreen] failed to load event', err && err.message);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [id]);

  if (!event) return <ActivityIndicator style={{ flex: 1 }} />;

  const isFav = favorites.includes(event.id);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.meta}>{event.speaker}</Text>
        <Text style={styles.metaSmall}>{event.time} • {event.room}</Text>
        <Text style={styles.desc}>{event.description}</Text>

        <TouchableOpacity style={[styles.primaryBtn, { marginTop: 18 }]} onPress={() => toggleFavorite(event.id)}>
          <Text style={styles.primaryBtnText}>{isFav ? 'Quitar de favoritos' : 'Marcar como favorito'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#f8fafc' },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 10, shadowColor: '#000', shadowOpacity: 0.03, elevation: 2 },
  title: { fontSize: 20, fontWeight: '800', color: '#052f1f', marginBottom: 8 },
  meta: { color: '#334155' },
  metaSmall: { color: '#6b7280', marginTop: 4 },
  desc: { fontSize: 16, lineHeight: 22, marginTop: 12, color: '#0f172a' },
  primaryBtn: { backgroundColor: '#0b8043', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '700' },
});
