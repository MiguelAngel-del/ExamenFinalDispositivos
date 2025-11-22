import React, { createContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const FavoritesKey = 'CITEIN_favorites_v1';
const ProfileKey = 'CITEIN_profile_v1';

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [favorites, setFavorites] = useState([]); // array of event ids
  const [profile, setProfileState] = useState({ nombre: '', carnet: '', carrera: '' });

  useEffect(() => {
    (async () => {
      try {
        const f = await AsyncStorage.getItem(FavoritesKey);
        if (f) setFavorites(JSON.parse(f));
      } catch (e) {
        console.warn('Error loading favorites', e);
      }
      try {
        const p = await AsyncStorage.getItem(ProfileKey);
        if (p) setProfileState(JSON.parse(p));
      } catch (e) {
        console.warn('Error loading profile', e);
      }
    })();
  }, []);

  // Persist helpers: write immediately when setter called to avoid race on app exit
  async function persistFavorites(newFavorites) {
    try {
      await AsyncStorage.setItem(FavoritesKey, JSON.stringify(newFavorites));
    } catch (e) {
      console.warn('Error saving favorites', e);
    }
  }

  async function persistProfile(newProfile) {
    try {
      await AsyncStorage.setItem(ProfileKey, JSON.stringify(newProfile));
    } catch (e) {
      console.warn('Error saving profile', e);
    }
  }

  async function toggleFavorite(id) {
    try {
      const exists = favorites.includes(id);
      const next = exists ? favorites.filter((x) => x !== id) : [...favorites, id];
      setFavorites(next);
      await persistFavorites(next);
    } catch (e) {
      console.warn('Error toggling favorite', e);
    }
  }

  async function setProfile(newProfile) {
    setProfileState(newProfile);
    await persistProfile(newProfile);
  }

  return (
    <AppContext.Provider value={{ favorites, toggleFavorite, profile, setProfile }}>
      {children}
    </AppContext.Provider>
  );
}
