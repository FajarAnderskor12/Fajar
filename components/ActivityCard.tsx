import { ActivityItem } from '@/data/activities';
import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ScalePressable from './ScalePressable';

type Props = { item: ActivityItem };

export default function ActivityCard({ item }: Props) {
  const { theme } = useTheme();

  return (
    <ScalePressable
      style={[
        styles.card,
        { backgroundColor: theme.card, shadowColor: theme.shadow },
      ]}
    >
      <View style={[styles.timeBox, { backgroundColor: item.color + '20' }]}>
        <Text style={[styles.time, { color: item.color }]}>{item.time}</Text>
      </View>
      <View style={[styles.iconCircle, { backgroundColor: item.color }]}>
        <Ionicons name={item.icon} size={20} color="#FFF" />
      </View>
      <View style={styles.body}>
        <Text style={[styles.description, { color: theme.text }]}>
          {item.description}
        </Text>
        <Text style={[styles.category, { color: theme.textSecondary }]}>
          {item.category}
        </Text>
      </View>
    </ScalePressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: LAYOUT.radius,
    padding: LAYOUT.cardPadding,
    marginBottom: 12,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  timeBox: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    minWidth: 58,
    alignItems: 'center',
  },
  time: { fontSize: 13, fontWeight: '700' },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 12,
  },
  body: { flex: 1 },
  description: { fontSize: 16, fontWeight: '600' },
  category: { fontSize: 12, marginTop: 2 },
});
