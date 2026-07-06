import { storageService } from '@/services/storage';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useCallback } from 'react';

export function useRequireAuth() {
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      const check = async () => {
        const isLoggedIn = await storageService.isLoggedIn();
        if (!isLoggedIn) {
          router.replace('/login');
        }
      };
      check();
    }, [router])
  );
}
