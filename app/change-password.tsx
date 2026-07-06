import AnimatedSlideUp from '@/components/AnimatedSlideUp';
import Button from '@/components/Button';
import Header from '@/components/Header';
import Input from '@/components/Input';
import { authPasswordService, validatePasswordStrength } from '@/services/authPassword';
import { useRequireAuth } from '@/hooks/useRequireAuth';
import { useTheme } from '@/hooks/useTheme';
import { VALID_NIM } from '@/data/profile';
import { LAYOUT } from '@/constants/layout';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ChangePasswordScreen() {
  useRequireAuth();
  const { theme } = useTheme();
  const router = useRouter();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({ current: '', next: '', confirm: '' });

  const validate = () => {
    const nextErrors = { current: '', next: '', confirm: '' };
    if (!current.trim()) nextErrors.current = 'Password lama wajib diisi';
    const strength = validatePasswordStrength(next, VALID_NIM);
    if (strength) nextErrors.next = strength;
    if (next !== confirm) nextErrors.confirm = 'Konfirmasi tidak cocok';
    setErrors(nextErrors);
    return !nextErrors.current && !nextErrors.next && !nextErrors.confirm;
  };

  const handleSave = async () => {
    if (!validate()) return;

    setLoading(true);
    try {
      const result = await authPasswordService.changePassword(current, next, confirm);
      if (!result.ok) {
        Alert.alert('Gagal', result.error);
        return;
      }
      Alert.alert('Berhasil', 'Password berhasil diubah.', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: theme.background }]}
      edges={['top']}
    >
      <Header title="Ganti Password" subtitle="Keamanan akun" showBack />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <AnimatedSlideUp
            style={[styles.form, { backgroundColor: theme.card, shadowColor: theme.shadow }]}
          >
            <Text style={[styles.hint, { color: theme.textSecondary }]}>
              Password baru minimal 8 karakter, harus mengandung huruf dan angka.
            </Text>

            <Input
              label="Password Lama"
              value={current}
              onChangeText={setCurrent}
              secureTextEntry={!showCurrent}
              showToggle
              secureVisible={showCurrent}
              onToggleSecure={() => setShowCurrent((v) => !v)}
              error={errors.current}
            />
            <Input
              label="Password Baru"
              value={next}
              onChangeText={setNext}
              secureTextEntry={!showNext}
              showToggle
              secureVisible={showNext}
              onToggleSecure={() => setShowNext((v) => !v)}
              error={errors.next}
            />
            <Input
              label="Konfirmasi Password Baru"
              value={confirm}
              onChangeText={setConfirm}
              secureTextEntry={!showConfirm}
              showToggle
              secureVisible={showConfirm}
              onToggleSecure={() => setShowConfirm((v) => !v)}
              error={errors.confirm}
            />

            <Button title="Simpan Password" onPress={handleSave} loading={loading} />
          </AnimatedSlideUp>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  flex: { flex: 1 },
  content: { padding: LAYOUT.padding },
  form: {
    borderRadius: LAYOUT.radius,
    padding: LAYOUT.padding,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  hint: { fontSize: 13, lineHeight: 20, marginBottom: 16 },
});
