import AnimatedSlideUp from '@/components/AnimatedSlideUp';
import Button from '@/components/Button';
import CvSections from '@/components/CvSections';
import Header from '@/components/Header';
import ProfileAvatarPicker from '@/components/ProfileAvatarPicker';
import ProfileCard from '@/components/ProfileCard';
import ProfileQrModal from '@/components/ProfileQrModal';
import SectionTitle from '@/components/SectionTitle';
import { useData } from '@/context/DataContext';
import { getProfileFields } from '@/data/profile';
import { useRequireAuth } from '@/hooks/useRequireAuth';
import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import {
  buildProfileQrValue,
  createBackupPayload,
  exportBackup,
  pickAndParseBackup,
} from '@/utils/dataBackup';
import { downloadCvPdf } from '@/utils/downloadCvPdf';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BiodataScreen() {
  useRequireAuth();
  const { theme } = useTheme();
  const { profile, education, activities, cv, photoUri, importData } = useData();
  const router = useRouter();
  const fields = getProfileFields(profile);
  const [downloading, setDownloading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [importing, setImporting] = useState(false);
  const [qrVisible, setQrVisible] = useState(false);

  const qrValue = useMemo(() => buildProfileQrValue(profile), [profile]);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Profil ${profile.fullName}\nNIM: ${profile.nim}\n${profile.programStudi} — ${profile.universitas}\n📧 ${profile.email}\n📱 ${profile.phone}`,
      });
    } catch {
      // cancelled
    }
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadCvPdf(profile, education, cv);
    } finally {
      setDownloading(false);
    }
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      const payload = createBackupPayload(
        profile,
        education,
        activities,
        cv,
        photoUri
      );
      await exportBackup(payload);
    } finally {
      setExporting(false);
    }
  };

  const handleImport = async () => {
    setImporting(true);
    try {
      const payload = await pickAndParseBackup();
      if (!payload) return;

      Alert.alert(
        'Import Data',
        'Data profil saat ini akan diganti dengan isi file backup. Lanjutkan?',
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
    } finally {
      setImporting(false);
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
      edges={['top']}
    >
      <Header title="Biodata & CV" subtitle={profile.fullName} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <AnimatedSlideUp
          style={[
            styles.hero,
            { backgroundColor: theme.card, shadowColor: theme.shadow },
          ]}
        >
          <ProfileAvatarPicker />
          <Text style={[styles.photoHint, { color: theme.textSecondary }]}>
            Tap foto untuk ganti · tahan untuk reset
          </Text>
          <Text style={[styles.name, { color: theme.text }]}>
            {profile.fullName}
          </Text>
          <Text style={[styles.nim, { color: theme.textSecondary }]}>
            NIM: {profile.nim}
          </Text>
          <Text style={[styles.address, { color: theme.textSecondary }]}>
            {profile.alamat}
          </Text>
          <View style={styles.tags}>
            <View style={[styles.tag, { backgroundColor: theme.primary + '18' }]}>
              <Text style={[styles.tagText, { color: theme.primary }]}>
                {profile.programStudi}
              </Text>
            </View>
            <View style={[styles.tag, { backgroundColor: theme.secondary + '22' }]}>
              <Text style={[styles.tagText, { color: theme.secondary }]}>
                {profile.universitas}
              </Text>
            </View>
          </View>
        </AnimatedSlideUp>

        <View style={styles.actions}>
          <Button
            title="Edit Biodata"
            onPress={() => router.push('/edit/biodata')}
            variant="outline"
            style={styles.btn}
          />
          <Button title="Share" onPress={handleShare} variant="secondary" style={styles.btn} />
        </View>

        <View style={styles.actions}>
          <Button
            title="Preview CV"
            onPress={() => router.push('/cv-preview')}
            variant="outline"
            style={styles.btn}
          />
          <Button
            title="QR Profil"
            onPress={() => setQrVisible(true)}
            variant="secondary"
            style={styles.btn}
          />
        </View>

        <View style={styles.actions}>
          <Button
            title="Edit CV"
            onPress={() => router.push('/edit/cv')}
            variant="outline"
            style={styles.btn}
          />
          {downloading ? (
            <View style={[styles.btn, styles.loaderBox]}>
              <ActivityIndicator color={theme.primary} />
            </View>
          ) : (
            <Button
              title="Download CV"
              onPress={handleDownload}
              style={styles.btn}
            />
          )}
        </View>

        <View style={styles.actions}>
          {exporting ? (
            <View style={[styles.btn, styles.loaderBox]}>
              <ActivityIndicator color={theme.primary} />
            </View>
          ) : (
            <Button
              title="Export Data"
              onPress={handleExport}
              variant="outline"
              style={styles.btn}
            />
          )}
          {importing ? (
            <View style={[styles.btn, styles.loaderBox]}>
              <ActivityIndicator color={theme.primary} />
            </View>
          ) : (
            <Button
              title="Import Data"
              onPress={handleImport}
              variant="secondary"
              style={styles.btn}
            />
          )}
        </View>

        <SectionTitle title="Data Pribadi" subtitle="Informasi biodata lengkap" />

        {fields.map((field, i) => (
          <AnimatedSlideUp key={field.label} delay={i * 30}>
            <ProfileCard field={field} />
          </AnimatedSlideUp>
        ))}

        <SectionTitle title="Curriculum Vitae" subtitle="Ringkasan profil profesional" />
        <CvSections profile={profile} cv={cv} />

        <Button
          title="Tentang Aplikasi"
          onPress={() => router.push('/(tabs)/about')}
          variant="outline"
          style={styles.aboutBtn}
        />
      </ScrollView>

      <ProfileQrModal
        visible={qrVisible}
        onClose={() => setQrVisible(false)}
        value={qrValue}
        title={profile.fullName}
        subtitle={`NIM ${profile.nim} · ${profile.email}`}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: LAYOUT.padding, paddingBottom: 32 },
  hero: {
    alignItems: 'center',
    borderRadius: LAYOUT.radius,
    padding: LAYOUT.padding,
    marginBottom: LAYOUT.margin,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  photoHint: { fontSize: 11, marginTop: 6, marginBottom: 8 },
  name: { fontSize: 22, fontWeight: '700', marginBottom: 4 },
  nim: { fontSize: 14, marginBottom: 6 },
  address: { fontSize: 13, textAlign: 'center', lineHeight: 20, marginBottom: 12 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  tag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  tagText: { fontSize: 12, fontWeight: '600' },
  actions: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  btn: { flex: 1, minHeight: 48, paddingVertical: 12 },
  loaderBox: { alignItems: 'center', justifyContent: 'center' },
  aboutBtn: { marginTop: 8 },
});
