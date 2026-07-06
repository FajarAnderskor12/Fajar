import { VALID_NIM } from '@/data/profile';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PASSWORD_KEY = '@profil_mahasiswa_password';

export function validatePasswordStrength(
  password: string,
  username?: string
): string | null {
  if (password.length < 8) {
    return 'Password minimal 8 karakter';
  }
  if (!/\d/.test(password)) {
    return 'Password harus mengandung angka';
  }
  if (!/[a-zA-Z]/.test(password)) {
    return 'Password harus mengandung huruf';
  }
  if (username && password === username) {
    return 'Password tidak boleh sama dengan username';
  }
  return null;
}

export function validateUsername(username: string): string | null {
  const trimmed = username.trim();
  if (!trimmed) return 'Username wajib diisi';
  if (!/^\d{8}$/.test(trimmed)) {
    return 'Username harus 8 digit NIM';
  }
  if (trimmed !== VALID_NIM) {
    return 'NIM tidak terdaftar';
  }
  return null;
}

export const authPasswordService = {
  async getPassword(): Promise<string> {
    const stored = await AsyncStorage.getItem(PASSWORD_KEY);
    return stored ?? VALID_NIM;
  },

  async setPassword(password: string): Promise<void> {
    await AsyncStorage.setItem(PASSWORD_KEY, password);
  },

  async resetPassword(): Promise<void> {
    await AsyncStorage.removeItem(PASSWORD_KEY);
  },

  async validateLogin(username: string, password: string): Promise<boolean> {
    if (username.trim() !== VALID_NIM) return false;
    const stored = await this.getPassword();
    return password === stored;
  },

  async changePassword(
    current: string,
    next: string,
    confirm: string
  ): Promise<{ ok: true } | { ok: false; error: string }> {
    const stored = await this.getPassword();
    if (current !== stored) {
      return { ok: false, error: 'Password lama salah' };
    }

    const strengthError = validatePasswordStrength(next, VALID_NIM);
    if (strengthError) {
      return { ok: false, error: strengthError };
    }

    if (next !== confirm) {
      return { ok: false, error: 'Konfirmasi password tidak cocok' };
    }

    await this.setPassword(next);
    return { ok: true };
  },
};
