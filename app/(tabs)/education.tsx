import AnimatedSlideUp from '@/components/AnimatedSlideUp';
import Button from '@/components/Button';
import Header from '@/components/Header';
import Timeline from '@/components/Timeline';
import { useData } from '@/context/DataContext';
import { useRequireAuth } from '@/hooks/useRequireAuth';
import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EducationScreen() {
  useRequireAuth();
  const { theme } = useTheme();
  const { education } = useData();
  const router = useRouter();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
      edges={['top']}
    >
      <Header title="Riwayat Pendidikan" subtitle="SD — SMP — SMA/SMK — UYM" />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.desc, { color: theme.textSecondary }]}>
          Perjalanan pendidikan dari SD hingga Universitas Yatsi Madani.
        </Text>

        <Button
          title="Edit Pendidikan"
          onPress={() => router.push('/edit/education')}
          variant="outline"
          style={styles.editBtn}
        />

        {education.map((item, index) => (
          <AnimatedSlideUp key={item.id} delay={index * 70}>
            <Timeline item={item} isLast={index === education.length - 1} />
          </AnimatedSlideUp>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: LAYOUT.padding, paddingBottom: 32 },
  desc: { fontSize: 14, lineHeight: 22, marginBottom: 12 },
  editBtn: { marginBottom: LAYOUT.margin },
});
