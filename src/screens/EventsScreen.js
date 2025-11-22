import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { loadEvents } from '../services/eventsService';
import EventItem from '../components/EventItem';

export default function EventsScreen({ navigation }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const ev = await loadEvents();
      setEvents(ev);
      setLoading(false);
    })();
  }, []);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} />;

  return (
    <View style={{ flex: 1, backgroundColor: '#f1f5f9' }}>
      <View style={{ paddingHorizontal: 16, paddingVertical: 12 }}>
        <Text style={{ fontSize: 18, fontWeight: '800', color: '#0b8043' }}>Conferencias y Talleres</Text>
        <Text style={{ color: '#475569', marginTop: 4 }}>Toca un elemento para ver detalles y marcar favoritos.</Text>
      </View>

      <FlatList
        contentContainerStyle={{ paddingBottom: 24 }}
        data={events}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <EventItem event={item} onPress={() => navigation.navigate('EventDetail', { id: item.id })} />
        )}
      />
    </View>
  );
}
