import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';

type Props = TextInputProps & {
  label: string;
  showToggle?: boolean;
  secureVisible?: boolean;
  onToggleSecure?: () => void;
  error?: string;
};

export default function Input({
  label,
  showToggle = false,
  secureVisible = false,
  onToggleSecure,
  error,
  style,
  ...rest
}: Props) {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
      <View
        style={[
          styles.wrapper,
          {
            backgroundColor: theme.inputBg,
            borderColor: error ? theme.danger : theme.border,
          },
        ]}
      >
        <TextInput
          style={[styles.input, { color: theme.text }, style]}
          placeholderTextColor={theme.textSecondary}
          {...rest}
        />
        {showToggle && (
          <Pressable onPress={onToggleSecure} style={styles.toggle}>
            <Ionicons
              name={secureVisible ? 'eye-off-outline' : 'eye-outline'}
              size={22}
              color={theme.textSecondary}
            />
          </Pressable>
        )}
      </View>
      {error ? (
        <Text style={[styles.error, { color: theme.danger }]}>{error}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: LAYOUT.margin },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 8 },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: LAYOUT.radius,
    borderWidth: 1,
    paddingHorizontal: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  input: { flex: 1, paddingVertical: 14, fontSize: 16 },
  toggle: { padding: 4 },
  error: { fontSize: 12, marginTop: 4 },
});
