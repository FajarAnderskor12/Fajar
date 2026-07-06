import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  style?: ViewStyle;
  disabled?: boolean;
};

export default function Button({
  title,
  onPress,
  loading = false,
  variant = 'primary',
  style,
  disabled = false,
}: Props) {
  const { theme } = useTheme();

  const bg =
    variant === 'primary'
      ? theme.primary
      : variant === 'secondary'
        ? theme.secondary
        : variant === 'danger'
          ? theme.danger
          : 'transparent';

  const textColor =
    variant === 'outline' ? theme.primary : theme.white;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      android_ripple={{ color: 'rgba(255,255,255,0.25)' }}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: bg,
          borderColor: theme.primary,
          opacity: pressed || loading ? 0.85 : 1,
        },
        variant === 'outline' && styles.outline,
        (disabled || loading) && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <Text style={[styles.text, { color: textColor }]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: LAYOUT.radius,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
    elevation: 3,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  outline: {
    borderWidth: 2,
    elevation: 0,
    shadowOpacity: 0,
  },
  disabled: { opacity: 0.55 },
  text: { fontSize: 15, fontWeight: '700' },
});
