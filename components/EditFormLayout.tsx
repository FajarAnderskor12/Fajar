import { LAYOUT } from '@/constants/layout';
import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from './Button';
import Header from './Header';

type Props = {
  title: string;
  subtitle?: string;
  onSave: () => void;
  saving?: boolean;
  children: React.ReactNode;
};

export default function EditFormLayout({
  title,
  subtitle,
  onSave,
  saving = false,
  children,
}: Props) {
  const { theme } = useTheme();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
      edges={['top']}
    >
      <Header title={title} subtitle={subtitle} showBack showLogout={false} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View
            style={[
              styles.form,
              { backgroundColor: theme.card, shadowColor: theme.shadow },
            ]}
          >
            {children}
          </View>

          <Button
            title="Simpan Perubahan"
            onPress={onSave}
            loading={saving}
            style={styles.saveBtn}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  scroll: { padding: LAYOUT.padding, paddingBottom: 32 },
  form: {
    borderRadius: LAYOUT.radius,
    padding: LAYOUT.padding,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  saveBtn: { marginTop: LAYOUT.margin },
});
