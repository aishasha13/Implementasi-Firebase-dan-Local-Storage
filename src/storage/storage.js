import AsyncStorage from "@react-native-async-storage/async-storage";

export const storage = {
  set: async (key, value) => {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  },
  get: async (key) => {
    const val = await AsyncStorage.getItem(key);
    return val ? JSON.parse(val) : null;
  },
  remove: async (key) => {
    await AsyncStorage.removeItem(key);
  },
};
