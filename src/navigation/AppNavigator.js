import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import WelcomeScreen from '../screens/WelcomeScreen';
import EventsScreen from '../screens/EventsScreen';
import EventDetailScreen from '../screens/EventDetailScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import QRScreen from '../screens/QRScreen';
import AttendanceView from '../screens/AttendanceView';
import LogoutScreen from '../screens/LogoutScreen';
import AppHeader from '../components/AppHeader';
import { Ionicons } from '@expo/vector-icons';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function EventsStack() {
  return (
    <Stack.Navigator screenOptions={{ header: (props) => <AppHeader {...props} /> }}>
      <Stack.Screen name="Events" component={EventsScreen} options={{ title: 'Conf. y Tall.' }} />
      <Stack.Screen name="EventDetail" component={EventDetailScreen} options={{ title: 'Detalle de evento' }} />
    </Stack.Navigator>
  );
}

function FavoritesStack() {
  return (
    <Stack.Navigator screenOptions={{ header: (props) => <AppHeader {...props} /> }}>
      <Stack.Screen name="Favorites" component={FavoritesScreen} options={{ title: 'Favoritos' }} />
      <Stack.Screen name="EventDetail" component={EventDetailScreen} options={{ title: 'Detalle' }} />
    </Stack.Navigator>
  );
}

function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={{ header: (props) => <AppHeader {...props} /> }}>
      <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Perfil' }} />
      <Stack.Screen name="QR" component={QRScreen} options={{ title: 'Mi QR de Asistencia' }} />
      <Stack.Screen name="AttendanceView" component={AttendanceView} options={{ title: 'Datos de Asistencia' }} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="MainTabs">
          {() => (
            <Tab.Navigator
              screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: '#0b8043',
                tabBarInactiveTintColor: '#6b7280',
                tabBarShowLabel: true,
                tabBarStyle: { height: 64, paddingBottom: 6 },
              }}
            >
              <Tab.Screen
                name="Conferencias"
                component={EventsStack}
                options={{
                  tabBarLabel: 'C y T',
                  tabBarIcon: ({ color, size }) => <Ionicons name="list" size={size} color={color} />,
                }}
              />
              <Tab.Screen
                name="Favoritos"
                component={FavoritesStack}
                options={{
                  tabBarLabel: 'Favoritos',
                  tabBarIcon: ({ color, size }) => <Ionicons name="star-outline" size={size} color={color} />,
                }}
              />
              <Tab.Screen
                name="Perfil"
                component={ProfileStack}
                options={{
                  tabBarLabel: 'Perfil',
                  tabBarIcon: ({ color, size }) => <Ionicons name="person" size={size} color={color} />,
                }}
              />
              <Tab.Screen
                name="Salir"
                component={LogoutScreen}
                options={{
                  tabBarLabel: 'Salir',
                  tabBarIcon: ({ color, size }) => <Ionicons name="log-out-outline" size={size} color={color} />,
                }}
              />
            </Tab.Navigator>
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
