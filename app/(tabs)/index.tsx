import ActivityCard from '@/components/ActivityCard';
import AnimatedSlideUp from '@/components/AnimatedSlideUp';
import EmptyState from '@/components/EmptyState';
import Header from '@/components/Header';
import ProfileAvatarPicker from '@/components/ProfileAvatarPicker';
import ScalePressable from '@/components/ScalePressable';
import SectionTitle from '@/components/SectionTitle';
import { ActivityItem } from '@/data/activities';
import { useData } from '@/context/DataContext';
import { useRequireAuth } from '@/hooks/useRequireAuth';
import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import { downloadCvPdf } from '@/utils/downloadCvPdf';
import { buildProfileQrValue } from '@/utils/dataBackup';
import ProfileQrModal from '@/components/ProfileQrModal';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 11) return 'Selamat Pagi';
  if (hour < 15) return 'Selamat Siang';
  if (hour < 18) return 'Selamat Sore';
  return 'Selamat Malam';
}

function parseTimeMinutes(time: string): number {
  const [h, m] = time.split('.').map(Number);
  return h * 60 + (m || 0);
}

function getUpcomingActivities(
  activities: ActivityItem[],
  limit = 3
): ActivityItem[] {
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  const upcoming = activities.filter(
    (item) => parseTimeMinutes(item.time) >= nowMinutes
  );

  if (upcoming.length >= limit) return upcoming.slice(0, limit);
  return [...upcoming, ...activities].slice(0, limit);
}

type Shortcut = {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  route?: string;
  action?: 'downloadCv' | 'previewCv' | 'showQr';
};

const SHORTCUTS: Shortcut[] = [
  {
    label: 'Edit Biodata',
    icon: 'create-outline',
    color: '#2563EB',
    route: '/edit/biodata',
  },
  {
    label: 'Edit CV',
    icon: 'document-text-outline',
    color: '#8B5CF6',
    route: '/edit/cv',
  },
  {
    label: 'Praktikum',
    icon: 'restaurant-outline',
    color: '#F97316',
    route: '/(tabs)/praktikum',
  },
  {
    label: 'Preview CV',
    icon: 'eye-outline',
    color: '#6366F1',
    action: 'previewCv',
  },
  {
    label: 'QR Profil',
    icon: 'qr-code-outline',
    color: '#EC4899',
    action: 'showQr',
  },
  {
    label: 'Download CV',
    icon: 'download-outline',
    color: '#10B981',
    action: 'downloadCv',
  },
];

export default function DashboardHomeScreen() {
  useRequireAuth();
  const { theme } = useTheme();
  const { profile, education, activities, cv, refresh } = useData();
  const router = useRouter();
  const [downloading, setDownloading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [qrVisible, setQrVisible] = useState(false);

  const greeting = useMemo(() => getGreeting(), []);
  const upcoming = useMemo(
    () => getUpcomingActivities(activities),
    [activities]
  );
  const qrValue = useMemo(() => buildProfileQrValue(profile), [profile]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  }, [refresh]);

  const handleShortcut = async (item: Shortcut) => {
    if (item.action === 'previewCv') {
      router.push('/cv-preview');
      return;
    }
    if (item.action === 'showQr') {
      setQrVisible(true);
      return;
    }
    if (item.action === 'downloadCv') {
      setDownloading(true);
      try {
        await downloadCvPdf(profile, education, cv);
      } finally {
        setDownloading(false);
      }
      return;
    }
    if (item.route) router.push(item.route as never);
  };

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: theme.background }]}
      edges={['top']}
    >
      <Header title="Dashboard" subtitle={greeting} />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.primary}
            colors={[theme.primary]}
          />
        }
      >
        <AnimatedSlideUp delay={0}>
          <View
            style={[
              styles.profileCard,
              { backgroundColor: theme.card, shadowColor: theme.shadow },
            ]}
          >
            <ProfileAvatarPicker size={72} />
            <View style={styles.profileInfo}>
              <Text style={[styles.greeting, { color: theme.textSecondary }]}>
                {greeting} 👋
              </Text>
              <Text style={[styles.name, { color: theme.text }]}>
                {profile.fullName}
              </Text>
              <Text style={[styles.nim, { color: theme.primary }]}>
                NIM {profile.nim}
              </Text>
              <Text style={[styles.study, { color: theme.textSecondary }]}>
                {profile.programStudi}
              </Text>
            </View>
          </View>
        </AnimatedSlideUp>

        <AnimatedSlideUp delay={80}>
          <SectionTitle
            title="Jadwal Berikutnya"
            subtitle="Aktivitas hari ini"
          />
          {activities.length === 0 ? (
            <EmptyState
              icon="calendar-outline"
              title="Belum ada jadwal"
              description="Tambahkan aktivitas harian untuk melihat ringkasan di dashboard."
              actionLabel="Atur Aktivitas"
              onAction={() => router.push('/edit/activities')}
            />
          ) : (
            upcoming.map((item) => (
              <ActivityCard key={item.id} item={item} />
            ))
          )}
          <ScalePressable
            style={[styles.linkBtn, { backgroundColor: theme.primary + '12' }]}
            onPress={() => router.push('/(tabs)/activities')}
          >
            <Text style={[styles.linkText, { color: theme.primary }]}>
              Lihat semua aktivitas →
            </Text>
          </ScalePressable>
        </AnimatedSlideUp>

        <AnimatedSlideUp delay={160}>
          <SectionTitle title="Akses Cepat" subtitle="Shortcut menu utama" />
          <View style={styles.shortcutGrid}>
            {SHORTCUTS.map((item) => (
              <ScalePressable
                key={item.label}
                style={[
                  styles.shortcut,
                  { backgroundColor: theme.card, shadowColor: theme.shadow },
                ]}
                onPress={() => handleShortcut(item)}
                disabled={item.action === 'downloadCv' && downloading}
              >
                <View
                  style={[
                    styles.shortcutIcon,
                    { backgroundColor: item.color + '20' },
                  ]}
                >
                  {item.action === 'downloadCv' && downloading ? (
                    <ActivityIndicator size="small" color={item.color} />
                  ) : (
                    <Ionicons name={item.icon} size={24} color={item.color} />
                  )}
                </View>
                <Text style={[styles.shortcutLabel, { color: theme.text }]}>
                  {item.label}
                </Text>
              </ScalePressable>
            ))}
          </View>
        </AnimatedSlideUp>

        <AnimatedSlideUp delay={240}>
          <View
            style={[
              styles.statsRow,
              { backgroundColor: theme.card, shadowColor: theme.shadow },
            ]}
          >
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: theme.primary }]}>
                {education.length}
              </Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                Pendidikan
              </Text>
            </View>
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: theme.primary }]}>
                {activities.length}
              </Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                Aktivitas
              </Text>
            </View>
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: theme.primary }]}>
                {cv.softSkill.length + cv.hardSkill.length}
              </Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                Skill CV
              </Text>
            </View>
          </View>
        </AnimatedSlideUp>
      </ScrollView>

      <ProfileQrModal
        visible={qrVisible}
        onClose={() => setQrVisible(false)}
        value={qrValue}
        title={profile.fullName}
        subtitle={`NIM ${profile.nim} · ${profile.programStudi}`}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    padding: LAYOUT.padding,
    paddingBottom: 32,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: LAYOUT.radius,
    padding: LAYOUT.cardPadding,
    marginBottom: 8,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    gap: 16,
  },
  profileInfo: { flex: 1 },
  greeting: { fontSize: 13, fontWeight: '500' },
  name: { fontSize: 18, fontWeight: '700', marginTop: 2 },
  nim: { fontSize: 14, fontWeight: '600', marginTop: 4 },
  study: { fontSize: 12, marginTop: 2 },
  linkBtn: {
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 8,
  },
  linkText: { fontSize: 14, fontWeight: '600' },
  shortcutGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 8,
  },
  shortcut: {
    width: '47%',
    borderRadius: LAYOUT.radius,
    padding: LAYOUT.cardPadding,
    alignItems: 'center',
    elevation: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  shortcutIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  shortcutLabel: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    borderRadius: LAYOUT.radius,
    padding: LAYOUT.cardPadding,
    elevation: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 22, fontWeight: '700' },
  statLabel: { fontSize: 11, marginTop: 4, fontWeight: '500' },
  divider: { width: 1, marginVertical: 4 },
});
