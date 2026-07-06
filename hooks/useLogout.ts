import { storageService } from '@/services/storage';
import { useRouter } from 'expo-router';
import { useCallback } from 'react';
import { Alert } from 'react-native';

export function useLogout() {
  const router = useRouter();

  return useCallback(() => {
    Alert.alert('Logout', 'Apakah Anda yakin ingin logout?', [
      { text: 'Tidak', style: 'cancel' },
      {
        text: 'Ya',
        style: 'destructive',
        onPress: async () => {
          await storageService.logout();
          router.replace('/login');
        },
      },
    ]);
  }, [router]);
}
