import EditFormLayout from '@/components/EditFormLayout';
import Input from '@/components/Input';
import SectionTitle from '@/components/SectionTitle';
import { EducationItem } from '@/data/education';
import { useData } from '@/context/DataContext';
import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';

export default function EditEducationScreen() {
  const { education, saveEducation } = useData();
  const { theme } = useTheme();
  const router = useRouter();
  const [items, setItems] = useState<EducationItem[]>(education);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setItems(education);
  }, [education]);

  const updateItem = (id: string, field: keyof EducationItem, value: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleSave = async () => {
    const invalid = items.find((i) => !i.school.trim() || !i.tahunMasuk.trim());
    if (invalid) {
      Alert.alert('Validasi', 'Nama sekolah dan tahun masuk wajib diisi.');
      return;
    }

    setSaving(true);
    try {
      await saveEducation(items);
      Alert.alert('Berhasil', 'Riwayat pendidikan berhasil disimpan.', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch {
      Alert.alert('Gagal', 'Tidak dapat menyimpan data pendidikan.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <EditFormLayout
      title="Edit Pendidikan"
      subtitle="SD — SMP — SMA/SMK — UYM"
      onSave={handleSave}
      saving={saving}
    >
      {items.map((item, index) => (
        <View
          key={item.id}
          style={[
            styles.block,
            index > 0 && styles.blockGap,
            { borderColor: theme.border },
          ]}
        >
          <View style={[styles.levelBadge, { backgroundColor: item.color + '22' }]}>
            <Text style={[styles.levelText, { color: item.color }]}>
              {item.level}
            </Text>
          </View>

          <Input
            label="Nama Sekolah"
            value={item.school}
            onChangeText={(v) => updateItem(item.id, 'school', v)}
          />
          <Input
            label="Jurusan (opsional)"
            value={item.jurusan ?? ''}
            onChangeText={(v) => updateItem(item.id, 'jurusan', v)}
            placeholder="Kosongkan jika tidak ada"
          />
          <Input
            label="Tahun Masuk"
            value={item.tahunMasuk}
            onChangeText={(v) => updateItem(item.id, 'tahunMasuk', v)}
            keyboardType="number-pad"
          />
          <Input
            label="Tahun Lulus"
            value={item.tahunLulus}
            onChangeText={(v) => updateItem(item.id, 'tahunLulus', v)}
          />
          <Input
            label="Prestasi (opsional)"
            value={item.prestasi ?? ''}
            onChangeText={(v) => updateItem(item.id, 'prestasi', v)}
            multiline
          />
        </View>
      ))}

      <SectionTitle
        title="Tips"
        subtitle="Data disimpan secara lokal di perangkat Anda"
      />
    </EditFormLayout>
  );
}

const styles = StyleSheet.create({
  block: {
    borderTopWidth: 1,
    paddingTop: LAYOUT.padding,
  },
  blockGap: { marginTop: 4 },
  levelBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 12,
  },
  levelText: { fontSize: 14, fontWeight: '700' },
});
