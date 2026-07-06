import AnimatedFadeIn from '@/components/AnimatedFadeIn';
import { APP_INFO } from '@/data/settings';
import { APP_LOGO } from '@/data/profile';
import { useData } from '@/context/DataContext';
import { useTheme } from '@/hooks/useTheme';
import { storageService } from '@/services/storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SplashScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { profile } = useData();
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.85);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 800 });
    scale.value = withSpring(1, { damping: 12 });

    const navigate = async () => {
      const isLoggedIn = await storageService.isLoggedIn();
      await new Promise((r) => setTimeout(r, 2000));
      router.replace(isLoggedIn ? '/(tabs)' : '/login');
    };
    navigate();
  }, [opacity, scale, router]);

  const animStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <LinearGradient colors={theme.gradient} style={styles.container}>
      <SafeAreaView style={styles.safe}>
        <Animated.View style={[styles.content, animStyle]}>
          <AnimatedFadeIn>
            <Image source={APP_LOGO} style={styles.logo} />
          </AnimatedFadeIn>
          <Text style={styles.appName}>{APP_INFO.name}</Text>
          <Text style={styles.student}>{profile.fullName}</Text>
          <ActivityIndicator size="large" color="#FFF" style={styles.loader} />
          <Text style={styles.loadingText}>Memuat aplikasi...</Text>
        </Animated.View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  content: { alignItems: 'center', paddingHorizontal: 32 },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 24,
    backgroundColor: '#FFF',
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.85)',
  },
  appName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  student: { fontSize: 16, color: 'rgba(255,255,255,0.9)', marginBottom: 32 },
  loader: { marginBottom: 12 },
  loadingText: { fontSize: 14, color: 'rgba(255,255,255,0.8)' },
});
