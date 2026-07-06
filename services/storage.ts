import AsyncStorage from '@react-native-async-storage/async-storage';

const AUTH_KEY = '@profil_mahasiswa_auth';
const THEME_KEY = '@profil_mahasiswa_theme';

export const storageService = {
  async setLoggedIn(nim: string): Promise<void> {
    await AsyncStorage.setItem(AUTH_KEY, nim);
  },

  async isLoggedIn(): Promise<boolean> {
    const value = await AsyncStorage.getItem(AUTH_KEY);
    return value !== null;
  },

  async getNim(): Promise<string | null> {
    return AsyncStorage.getItem(AUTH_KEY);
  },

  async logout(): Promise<void> {
    await AsyncStorage.removeItem(AUTH_KEY);
  },

  async getThemeMode(): Promise<'light' | 'dark' | null> {
    return AsyncStorage.getItem(THEME_KEY) as Promise<'light' | 'dark' | null>;
  },

  async setThemeMode(mode: 'light' | 'dark'): Promise<void> {
    await AsyncStorage.setItem(THEME_KEY, mode);
  },
};

// Backward compatibility
export const storage = {
  setLoggedIn: storageService.setLoggedIn,
  isLoggedIn: storageService.isLoggedIn,
  getNim: storageService.getNim,
  logout: storageService.logout,
};
