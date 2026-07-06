import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

type Props = {
  message?: string;
  fullScreen?: boolean;
};

export default function Loading({ message = 'Memuat...', fullScreen = true }: Props) {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, fullScreen && styles.full, { backgroundColor: theme.background }]}>
      <ActivityIndicator size="large" color={theme.primary} />
      <Text style={[styles.text, { color: theme.textSecondary }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  full: { flex: 1 },
  text: { fontSize: 14 },
});
