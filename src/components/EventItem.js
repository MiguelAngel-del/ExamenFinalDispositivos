import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { AppContext } from '../context/AppContext';

export default function EventItem({ event, onPress }) {
  const { favorites, toggleFavorite } = useContext(AppContext);
  const isFav = favorites.includes(event.id);

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.meta}>{event.speaker}</Text>
          <Text style={styles.metaSmall}>{event.time} • {event.room}</Text>
        </View>
        <TouchableOpacity onPress={() => toggleFavorite(event.id)} style={styles.starWrap}>
          <Text style={[styles.star, isFav ? styles.starOn : null]}>{isFav ? '★' : '☆'}</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginHorizontal: 12, marginVertical: 8, shadowColor: '#000', shadowOpacity: 0.03, elevation: 2 },
  row: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 16, fontWeight: '700', marginBottom: 4, color: '#052f1f' },
  meta: { color: '#334155' },
  metaSmall: { color: '#6b7280', marginTop: 6 },
  starWrap: { padding: 8 },
  star: { fontSize: 22, color: '#999' },
  starOn: { color: '#0b8043' },
});
