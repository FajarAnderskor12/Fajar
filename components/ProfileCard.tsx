import { ProfileField } from '@/data/profile';
import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ScalePressable from './ScalePressable';

type Props = { field: ProfileField };

export default function ProfileCard({ field }: Props) {
  const { theme } = useTheme();

  return (
    <ScalePressable
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          shadowColor: theme.shadow,
        },
      ]}
    >
      <View style={[styles.iconBox, { backgroundColor: theme.primary + '18' }]}>
        <Ionicons name={field.icon} size={22} color={theme.primary} />
      </View>
      <View style={styles.content}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>
          {field.label}
        </Text>
        <Text style={[styles.value, { color: theme.text }]}>{field.value}</Text>
      </View>
    </ScalePressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: LAYOUT.radius,
    padding: LAYOUT.cardPadding,
    marginBottom: 12,
    alignItems: 'flex-start',
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  content: { flex: 1 },
  label: {
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  value: { fontSize: 15, fontWeight: '500', lineHeight: 22 },
});
