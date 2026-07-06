import { ActivityItem } from '@/data/activities';
import { CvExtraData } from '@/data/cv';
import { EducationItem } from '@/data/education';
import { ProfileData } from '@/data/profile';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { Alert } from 'react-native';

export type BackupPayload = {
  version: 1;
  exportedAt: string;
  profile: ProfileData;
  education: EducationItem[];
  activities: ActivityItem[];
  cv: CvExtraData;
  photoUri: string | null;
};

export function createBackupPayload(
  profile: ProfileData,
  education: EducationItem[],
  activities: ActivityItem[],
  cv: CvExtraData,
  photoUri: string | null
): BackupPayload {
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    profile,
    education,
    activities,
    cv,
    photoUri,
  };
}

function isValidBackup(data: unknown): data is BackupPayload {
  if (!data || typeof data !== 'object') return false;
  const b = data as BackupPayload;
  return (
    b.version === 1 &&
    !!b.profile?.fullName &&
    Array.isArray(b.education) &&
    Array.isArray(b.activities) &&
    !!b.cv
  );
}

export async function exportBackup(payload: BackupPayload): Promise<void> {
  const json = JSON.stringify(payload, null, 2);
  const fileName = `backup-profil-${payload.profile.nim}-${Date.now()}.json`;
  const path = `${FileSystem.cacheDirectory}${fileName}`;
  await FileSystem.writeAsStringAsync(path, json);

  const canShare = await Sharing.isAvailableAsync();
  if (!canShare) {
    Alert.alert('Export Berhasil', `File disimpan di:\n${path}`);
    return;
  }

  await Sharing.shareAsync(path, {
    mimeType: 'application/json',
    dialogTitle: 'Export Data Profil',
    UTI: 'public.json',
  });
}

export async function pickAndParseBackup(): Promise<BackupPayload | null> {
  const result = await DocumentPicker.getDocumentAsync({
    type: 'application/json',
    copyToCacheDirectory: true,
  });

  if (result.canceled || !result.assets[0]) return null;

  try {
    const content = await FileSystem.readAsStringAsync(result.assets[0].uri);
    const parsed: unknown = JSON.parse(content);
    if (!isValidBackup(parsed)) {
      Alert.alert('Gagal', 'Format file backup tidak valid.');
      return null;
    }
    return parsed;
  } catch {
    Alert.alert('Gagal', 'Tidak dapat membaca file backup.');
    return null;
  }
}

export function buildProfileQrValue(profile: ProfileData): string {
  return JSON.stringify({
    name: profile.fullName,
    nim: profile.nim,
    email: profile.email,
    phone: profile.phone,
    program: profile.programStudi,
    university: profile.universitas,
  });
}
