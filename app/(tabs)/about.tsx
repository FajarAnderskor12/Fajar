import AnimatedSlideUp from '@/components/AnimatedSlideUp';
import Button from '@/components/Button';
import Header from '@/components/Header';
import { useData } from '@/context/DataContext';
import { APP_INFO } from '@/data/settings';
import { APP_LOGO } from '@/data/profile';
import { useRequireAuth } from '@/hooks/useRequireAuth';
import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import { notificationService } from '@/services/notifications';
import {
  createBackupPayload,
  exportBackup,
  pickAndParseBackup,
} from '@/utils/dataBackup';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const INFO = [
  { label: 'Versi Aplikasi', value: `v${APP_INFO.version}`, icon: 'information-circle-outline' as const },
  { label: 'Developer', value: APP_INFO.developer, icon: 'person-outline' as const },
  { label: 'Framework', value: APP_INFO.framework, icon: 'logo-react' as const },
  { label: 'Expo SDK', value: APP_INFO.expoSdk, icon: 'code-slash-outline' as const },
  { label: 'Universitas', value: APP_INFO.universitas, icon: 'school-outline' as const },
];

export default function AboutScreen() {
  useRequireAuth();
  const { theme } = useTheme();
  const { profile, education, activities, cv, photoUri, resetAllData, importData } =
    useData();
  const router = useRouter();
  const [notifEnabled, setNotifEnabled] = useState(false);
  const [notifLoading, setNotifLoading] = useState(true);

  useEffect(() => {
    notificationService.isEnabled().then((v) => {
      setNotifEnabled(v);
      setNotifLoading(false);
    });
  }, []);

  const handleNotifToggle = useCallback(
    async (value: boolean) => {
      if (value) {
        const granted = await notificationService.requestPermissions();
        if (!granted) {
          Alert.alert('Izin Diperlukan', 'Aktifkan notifikasi di pengaturan perangkat.');
          return;
        }
        const count = await notificationService.scheduleActivityReminders(activities);
        await notificationService.setEnabled(true);
        setNotifEnabled(true);
        Alert.alert(
          'Pengingat Aktif',
          count > 0
            ? `${count} pengingat jadwal dijadwalkan untuk hari ini.`
            : 'Tidak ada jadwal tersisa hari ini. Pengingat akan dijadwalkan saat ada aktivitas mendatang.'
        );
        return;
      }

      await notificationService.setEnabled(false);
      setNotifEnabled(false);
    },
    [activities]
  );

  const handleReset = () => {
    Alert.alert(
      'Reset Data',
      'Semua data biodata, pendidikan, aktivitas, CV, foto, dan password akan dikembalikan ke default. Lanjutkan?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await resetAllData();
            setNotifEnabled(false);
            Alert.alert('Berhasil', 'Data telah direset ke default.');
          },
        },
      ]
    );
  };

  const handleExport = async () => {
    const payload = createBackupPayload(profile, education, activities, cv, photoUri);
    await exportBackup(payload);
  };

  const handleImport = async () => {
    const payload = await pickAndParseBackup();
    if (!payload) return;

    Alert.alert(
      'Import Data',
      'Data profil akan diganti dengan isi file backup. Lanjutkan?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Import',
          onPress: async () => {
            await importData(payload);
            Alert.alert('Berhasil', 'Data berhasil diimpor.');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
      edges={['top']}
    >
      <Header title="Tentang Aplikasi" subtitle="Informasi Aplikasi" />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <AnimatedSlideUp
          style={[
            styles.logoBox,
            { backgroundColor: theme.card, shadowColor: theme.shadow },
          ]}
        >
          <Image source={APP_LOGO} style={styles.logo} />
          <View style={[styles.expoBadge, { backgroundColor: theme.primary + '18' }]}>
            <Ionicons name="logo-react" size={28} color={theme.primary} />
            <Text style={[styles.expoText, { color: theme.primary }]}>
              Expo SDK {APP_INFO.expoSdk}
            </Text>
          </View>
          <Text style={[styles.appName, { color: theme.text }]}>
            {APP_INFO.name}
          </Text>
        </AnimatedSlideUp>

        <AnimatedSlideUp
          style={[
            styles.settingCard,
            { backgroundColor: theme.card, shadowColor: theme.shadow },
          ]}
        >
          <View style={[styles.iconBox, { backgroundColor: theme.primary + '18' }]}>
            <Ionicons name="notifications-outline" size={22} color={theme.primary} />
          </View>
          <View style={styles.settingContent}>
            <Text style={[styles.settingLabel, { color: theme.text }]}>
              Pengingat Jadwal
            </Text>
            <Text style={[styles.settingDesc, { color: theme.textSecondary }]}>
              Notifikasi saat jadwal aktivitas hari ini
            </Text>
          </View>
          <Switch
            value={notifEnabled}
            onValueChange={handleNotifToggle}
            disabled={notifLoading}
            trackColor={{ false: theme.border, true: theme.primary + '66' }}
            thumbColor={notifEnabled ? theme.primary : '#f4f3f4'}
          />
        </AnimatedSlideUp>

        {INFO.map((item, i) => (
          <AnimatedSlideUp
            key={item.label}
            delay={i * 60}
            style={[
              styles.infoCard,
              { backgroundColor: theme.card, shadowColor: theme.shadow },
            ]}
          >
            <View style={[styles.iconBox, { backgroundColor: theme.primary + '18' }]}>
              <Ionicons name={item.icon} size={22} color={theme.primary} />
            </View>
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>
                {item.label}
              </Text>
              <Text style={[styles.infoValue, { color: theme.text }]}>
                {item.value}
              </Text>
            </View>
          </AnimatedSlideUp>
        ))}

        <AnimatedSlideUp delay={360}>
          <View style={styles.actionGroup}>
            <Button
              title="Ganti Password"
              onPress={() => router.push('/change-password')}
              variant="outline"
            />
            <Button title="Export Data" onPress={handleExport} variant="secondary" />
            <Button title="Import Data" onPress={handleImport} variant="outline" />
          </View>
        </AnimatedSlideUp>

        <AnimatedSlideUp delay={400}>
          <Text style={[styles.copyright, { color: theme.textSecondary }]}>
            {APP_INFO.copyright}
          </Text>
        </AnimatedSlideUp>

        <AnimatedSlideUp delay={450}>
          <Button
            title="Reset Semua Data"
            onPress={handleReset}
            variant="danger"
            style={styles.resetBtn}
          />
        </AnimatedSlideUp>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: LAYOUT.padding, paddingBottom: 32 },
  logoBox: {
    alignItems: 'center',
    borderRadius: LAYOUT.radius,
    padding: LAYOUT.padding,
    marginBottom: LAYOUT.margin,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  logo: { width: 90, height: 90, borderRadius: 22, marginBottom: 12 },
  expoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 12,
  },
  expoText: { fontSize: 14, fontWeight: '700' },
  appName: { fontSize: 18, fontWeight: '700', textAlign: 'center' },
  settingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: LAYOUT.radius,
    padding: LAYOUT.cardPadding,
    marginBottom: 12,
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  settingContent: { flex: 1 },
  settingLabel: { fontSize: 15, fontWeight: '600' },
  settingDesc: { fontSize: 12, marginTop: 2 },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: LAYOUT.radius,
    padding: LAYOUT.cardPadding,
    marginBottom: 12,
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  infoContent: { flex: 1 },
  infoLabel: { fontSize: 12, fontWeight: '600', marginBottom: 2 },
  infoValue: { fontSize: 15, fontWeight: '600' },
  actionGroup: { gap: 10, marginTop: 4 },
  copyright: { fontSize: 12, textAlign: 'center', marginTop: 16, lineHeight: 20 },
  resetBtn: { marginTop: 20 },
});
