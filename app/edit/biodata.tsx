import EditFormLayout from '@/components/EditFormLayout';
import Input from '@/components/Input';
import { ProfileData } from '@/data/profile';
import { useData } from '@/context/DataContext';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert } from 'react-native';

const splitList = (text: string) =>
  text
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

export default function EditBiodataScreen() {
  const { profile, saveProfile } = useData();
  const router = useRouter();
  const [form, setForm] = useState<ProfileData>(profile);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const set = (key: keyof ProfileData, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    if (!form.fullName.trim() || !form.nim.trim()) {
      Alert.alert('Validasi', 'Nama lengkap dan NIM wajib diisi.');
      return;
    }

    setSaving(true);
    try {
      await saveProfile(form);
      Alert.alert('Berhasil', 'Biodata berhasil disimpan.', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch {
      Alert.alert('Gagal', 'Tidak dapat menyimpan biodata.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <EditFormLayout
      title="Edit Biodata"
      subtitle="Perbarui data pribadi"
      onSave={handleSave}
      saving={saving}
    >
      <Input label="NIM" value={form.nim} onChangeText={(v) => set('nim', v)} />
      <Input
        label="Nama Lengkap"
        value={form.fullName}
        onChangeText={(v) => set('fullName', v)}
      />
      <Input
        label="Program Studi"
        value={form.programStudi}
        onChangeText={(v) => set('programStudi', v)}
      />
      <Input
        label="Fakultas"
        value={form.fakultas}
        onChangeText={(v) => set('fakultas', v)}
      />
      <Input
        label="Universitas"
        value={form.universitas}
        onChangeText={(v) => set('universitas', v)}
      />
      <Input
        label="Tempat Lahir"
        value={form.tempatLahir}
        onChangeText={(v) => set('tempatLahir', v)}
      />
      <Input
        label="Tanggal Lahir"
        value={form.tanggalLahir}
        onChangeText={(v) => set('tanggalLahir', v)}
      />
      <Input
        label="Jenis Kelamin"
        value={form.jenisKelamin}
        onChangeText={(v) => set('jenisKelamin', v)}
      />
      <Input label="Agama" value={form.agama} onChangeText={(v) => set('agama', v)} />
      <Input
        label="Alamat"
        value={form.alamat}
        onChangeText={(v) => set('alamat', v)}
        multiline
      />
      <Input
        label="Email"
        value={form.email}
        onChangeText={(v) => set('email', v)}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Input
        label="Nomor HP"
        value={form.phone}
        onChangeText={(v) => set('phone', v)}
        keyboardType="phone-pad"
      />
      <Input
        label="Hobi (pisahkan dengan koma)"
        value={form.hobi.join(', ')}
        onChangeText={(v) => setForm((p) => ({ ...p, hobi: splitList(v) }))}
      />
      <Input
        label="Keahlian (pisahkan dengan koma)"
        value={form.keahlian.join(', ')}
        onChangeText={(v) => setForm((p) => ({ ...p, keahlian: splitList(v) }))}
      />
      <Input
        label="Bahasa (pisahkan dengan koma)"
        value={form.bahasa.join(', ')}
        onChangeText={(v) => setForm((p) => ({ ...p, bahasa: splitList(v) }))}
      />
      <Input
        label="Cita-cita"
        value={form.citaCita}
        onChangeText={(v) => set('citaCita', v)}
        multiline
      />
      <Input
        label="Motto Hidup"
        value={form.motto}
        onChangeText={(v) => set('motto', v)}
        multiline
      />
    </EditFormLayout>
  );
}
