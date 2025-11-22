import AsyncStorage from '@react-native-async-storage/async-storage';

export async function save(key, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.warn('Storage save error', e);
    return false;
  }
}

export async function load(key, defaultValue = null) {
  try {
    const v = await AsyncStorage.getItem(key);
    return v ? JSON.parse(v) : defaultValue;
  } catch (e) {
    console.warn('Storage load error', e);
    return defaultValue;
  }
}
