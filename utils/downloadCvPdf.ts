import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Alert, Platform } from 'react-native';
import { EducationItem } from '@/data/education';
import { ProfileData } from '@/data/profile';
import { CvExtraData } from '@/data/cv';
import { buildCvHtml } from '@/utils/generateCvPdf';

export async function downloadCvPdf(
  profile: ProfileData,
  education: EducationItem[],
  cv: CvExtraData
) {
  try {
    const html = buildCvHtml(profile, education, cv);
    const { uri } = await Print.printToFileAsync({ html });

    const canShare = await Sharing.isAvailableAsync();
    if (canShare) {
      await Sharing.shareAsync(uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Download CV',
        UTI: 'com.adobe.pdf',
      });
    } else {
      Alert.alert(
        'CV Tersimpan',
        Platform.OS === 'ios'
          ? 'File PDF berhasil dibuat.'
          : `PDF disimpan di: ${uri}`
      );
    }
  } catch {
    Alert.alert('Gagal', 'Tidak dapat membuat file CV. Coba lagi.');
  }
}
