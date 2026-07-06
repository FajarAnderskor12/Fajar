import { EducationItem } from '@/data/education';
import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import ScalePressable from './ScalePressable';

type Props = { item: EducationItem; isLast?: boolean };

export default function Timeline({ item, isLast = false }: Props) {
  const { theme } = useTheme();

  return (
    <View style={styles.wrapper}>
      <View style={styles.rail}>
        <View style={[styles.dot, { backgroundColor: item.color }]}>
          <Ionicons name={item.icon} size={18} color="#FFF" />
        </View>
        {!isLast && <View style={[styles.line, { backgroundColor: theme.border }]} />}
      </View>

      <ScalePressable
        style={[
          styles.card,
          { backgroundColor: theme.card, shadowColor: theme.shadow },
        ]}
      >
        <View style={[styles.badge, { backgroundColor: item.color + '22' }]}>
          <Text style={[styles.level, { color: item.color }]}>{item.level}</Text>
        </View>
        <Text style={[styles.school, { color: theme.text }]}>{item.school}</Text>
        {item.jurusan ? (
          <Text style={[styles.detail, { color: theme.textSecondary }]}>
            Jurusan: {item.jurusan}
          </Text>
        ) : null}
        <View style={styles.yearRow}>
          <Ionicons name="calendar-outline" size={14} color={theme.textSecondary} />
          <Text style={[styles.year, { color: theme.textSecondary }]}>
            {item.tahunMasuk} — {item.tahunLulus}
          </Text>
        </View>
        {item.prestasi ? (
          <View style={[styles.prestasiBox, { backgroundColor: theme.primary + '12' }]}>
            <Ionicons name="trophy-outline" size={14} color={theme.warning} />
            <Text style={[styles.prestasi, { color: theme.text }]}>
              {item.prestasi}
            </Text>
          </View>
        ) : null}
      </ScalePressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flexDirection: 'row', marginBottom: 4 },
  rail: { width: 40, alignItems: 'center' },
  dot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  line: { flex: 1, width: 2, marginVertical: 4, minHeight: 40 },
  card: {
    flex: 1,
    marginLeft: 8,
    marginBottom: 16,
    borderRadius: LAYOUT.radius,
    padding: LAYOUT.cardPadding,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 8,
  },
  level: { fontSize: 13, fontWeight: '700' },
  school: { fontSize: 16, fontWeight: '700', marginBottom: 6 },
  detail: { fontSize: 14, marginBottom: 6 },
  yearRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  year: { fontSize: 13, fontWeight: '500' },
  prestasiBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginTop: 10,
    padding: 10,
    borderRadius: 12,
  },
  prestasi: { flex: 1, fontSize: 13, lineHeight: 20 },
});
