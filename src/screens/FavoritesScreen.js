import React, { useContext, useEffect, useState } from 'react';
import { View, FlatList, Text } from 'react-native';
import { AppContext } from '../context/AppContext';
import { loadEvents } from '../services/eventsService';
import EventItem from '../components/EventItem';

export default function FavoritesScreen({ navigation }) {
  const { favorites } = useContext(AppContext);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    (async () => {
      const ev = await loadEvents();
      setEvents(ev.filter((e) => favorites.includes(e.id)));
    })();
  }, [favorites]);

  if (!events.length) return <View style={{flex:1,justifyContent:'center',alignItems:'center', backgroundColor:'#f8fafc'}}><Text style={{color:'#475569'}}>No hay favoritos aún.</Text></View>;

  return (
    <View style={{ flex: 1, backgroundColor:'#f8fafc' }}>
      <View style={{ paddingHorizontal: 16, paddingVertical: 12 }}>
        <Text style={{ fontSize: 18, fontWeight: '800', color: '#0b8043' }}>Favoritos</Text>
        <Text style={{ color: '#475569', marginTop: 4 }}>Tus actividades marcadas como favoritas aparecen aquí.</Text>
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
