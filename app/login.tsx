import AnimatedLoginLogo from '@/components/AnimatedLoginLogo';
import Button from '@/components/Button';
import Input from '@/components/Input';
import Loading from '@/components/Loading';
import { APP_INFO } from '@/data/settings';
import { VALID_NIM } from '@/data/profile';
import { authPasswordService, validateUsername } from '@/services/authPassword';
import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import { storageService } from '@/services/storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [errors, setErrors] = useState({ username: '', password: '' });
  const router = useRouter();
  const { theme } = useTheme();

  const progress = useSharedValue(0);
  const hintPulse = useSharedValue(1);

  useEffect(() => {
    storageService.isLoggedIn().then((ok) => {
      if (ok) router.replace('/(tabs)');
      else setCheckingAuth(false);
    });
  }, [router]);

  useEffect(() => {
    if (!checkingAuth && !showForm) {
      hintPulse.value = withRepeat(
        withSequence(
          withTiming(1.06, { duration: 900 }),
          withTiming(1, { duration: 900 })
        ),
        -1,
        true
      );
    }
  }, [checkingAuth, hintPulse, showForm]);

  const openForm = () => {
    setShowForm(true);
    progress.value = withSpring(1, { damping: 16, stiffness: 90 });
  };

  const stageStyle = useAnimatedStyle(() => ({
    paddingTop: interpolate(progress.value, [0, 1], [0, 8]),
  }));

  const logoStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(progress.value, [0, 1], [0, -8]) }],
    marginBottom: interpolate(progress.value, [0, 1], [28, 16]),
  }));

  const titleStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 0.4, 1], [1, 0.6, 1]),
    transform: [{ translateY: interpolate(progress.value, [0, 1], [0, -4]) }],
    marginBottom: interpolate(progress.value, [0, 1], [32, 24]),
  }));

  const hintStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 0.3], [1, 0]),
    transform: [
      { translateY: interpolate(progress.value, [0, 1], [0, 20]) },
      { scale: hintPulse.value },
    ],
  }));

  const formStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: interpolate(progress.value, [0, 1], [48, 0]) }],
  }));

  const validate = () => {
    const next = { username: '', password: '' };
    const userErr = validateUsername(username);
    if (userErr) next.username = userErr;
    if (!password.trim()) next.password = 'Password wajib diisi';
    else if (password.length < 8) next.password = 'Password minimal 8 karakter';
    setErrors(next);
    return !next.username && !next.password;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    const ok = await authPasswordService.validateLogin(username.trim(), password);
    if (!ok) {
      Alert.alert('Gagal', 'Username atau Password salah.');
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));

    try {
      await storageService.setLoggedIn(username.trim());
      router.replace('/(tabs)');
    } finally {
      setLoading(false);
    }
  };

  if (checkingAuth) return <Loading message="Memeriksa sesi..." />;

  return (
    <LinearGradient colors={theme.gradient} style={styles.gradient}>
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.flex}
        >
          <ScrollView
            contentContainerStyle={styles.scrollGrow}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            scrollEnabled={showForm}
          >
            <Animated.View
              style={[
                styles.stage,
                showForm ? styles.stageTop : styles.stageCenter,
                stageStyle,
              ]}
            >
              <Animated.View style={logoStyle}>
                <AnimatedLoginLogo
                  size={showForm ? 'normal' : 'large'}
                  onPress={showForm ? undefined : openForm}
                  disabled={showForm}
                />
              </Animated.View>

              <Animated.View style={[styles.headerText, titleStyle]}>
                <Text style={styles.appTitle}>{APP_INFO.name}</Text>
                <Text style={styles.appSubtitle}>Universitas Yatsi Madani</Text>
              </Animated.View>

              {!showForm && (
                <Animated.View style={[styles.hintWrap, hintStyle]}>
                  <Text style={styles.tapHint}>Ketuk logo untuk masuk</Text>
                </Animated.View>
              )}

              {showForm && (
                <Animated.View style={[styles.formOuter, formStyle]}>
                  <View style={styles.form}>
                    <Text style={styles.formTitle}>Masuk Akun</Text>
                    <Text style={styles.formSubtitle}>
                      Gunakan NIM (8 digit) sebagai username & password
                    </Text>

                    <Input
                      label="Username (NIM)"
                      placeholder="Contoh: 23050802"
                      value={username}
                      onChangeText={setUsername}
                      keyboardType="number-pad"
                      autoCapitalize="none"
                      error={errors.username}
                    />
                    <Input
                      label="Password (NIM)"
                      placeholder="Masukkan NIM Anda"
                      value={password}
                      onChangeText={setPassword}
                      secureTextEntry={!showPassword}
                      showToggle
                      secureVisible={showPassword}
                      onToggleSecure={() => setShowPassword((p) => !p)}
                      keyboardType="number-pad"
                      autoCapitalize="none"
                      error={errors.password}
                    />

                    <Button title="Login" onPress={handleLogin} loading={loading} />

                    <Text style={styles.hint}>
                      Demo: Username & Password = {VALID_NIM}
                      {'\n'}
                      Password baru (setelah ganti) harus huruf + angka, min. 8 karakter
                    </Text>
                  </View>
                </Animated.View>
              )}
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safe: { flex: 1 },
  flex: { flex: 1 },
  scrollGrow: { flexGrow: 1 },
  stage: {
    flex: 1,
    minHeight: 560,
    paddingHorizontal: LAYOUT.padding,
    paddingBottom: 32,
    alignItems: 'center',
  },
  stageCenter: {
    justifyContent: 'center',
  },
  stageTop: {
    justifyContent: 'flex-start',
    paddingTop: 16,
  },
  headerText: { alignItems: 'center' },
  appTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  appSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.88)',
    marginTop: 6,
    fontWeight: '500',
  },
  hintWrap: { marginTop: 4 },
  tapHint: {
    fontSize: 15,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.92)',
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  formOuter: {
    width: '100%',
    borderRadius: 32,
    overflow: 'hidden',
    elevation: 12,
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 20,
  },
  form: {
    backgroundColor: '#FFFFFF',
    borderRadius: 32,
    paddingHorizontal: LAYOUT.padding,
    paddingTop: 28,
    paddingBottom: LAYOUT.padding,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    textAlign: 'center',
    marginBottom: 6,
  },
  formSubtitle: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 22,
    lineHeight: 19,
  },
  hint: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 16,
    color: '#94A3B8',
    lineHeight: 18,
  },
});
