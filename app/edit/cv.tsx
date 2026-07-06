import EditFormLayout from '@/components/EditFormLayout';
import Input from '@/components/Input';
import SectionTitle from '@/components/SectionTitle';
import Button from '@/components/Button';
import { CvExtraData, ExpItem, OrgItem } from '@/data/cv';
import { useData } from '@/context/DataContext';
import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

const splitList = (text: string) =>
  text.split(',').map((s) => s.trim()).filter(Boolean);

export default function EditCvScreen() {
  const { cv, saveCv } = useData();
  const { theme } = useTheme();
  const router = useRouter();
  const [form, setForm] = useState<CvExtraData>(cv);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(cv);
  }, [cv]);

  const updateOrg = (index: number, field: keyof OrgItem, value: string) => {
    setForm((prev) => ({
      ...prev,
      organisasi: prev.organisasi.map((o, i) =>
        i === index ? { ...o, [field]: value } : o
      ),
    }));
  };

  const updateExp = (index: number, field: keyof ExpItem, value: string) => {
    setForm((prev) => ({
      ...prev,
      pengalaman: prev.pengalaman.map((p, i) =>
        i === index ? { ...p, [field]: value } : p
      ),
    }));
  };

  const addOrg = () => {
    setForm((prev) => ({
      ...prev,
      organisasi: [
        ...prev.organisasi,
        { name: '', role: '', periode: '' },
      ],
    }));
  };

  const addExp = () => {
    setForm((prev) => ({
      ...prev,
      pengalaman: [
        ...prev.pengalaman,
        { title: '', company: '', periode: '', desc: '' },
      ],
    }));
  };

  const removeOrg = (index: number) => {
    setForm((prev) => ({
      ...prev,
      organisasi: prev.organisasi.filter((_, i) => i !== index),
    }));
  };

  const removeExp = (index: number) => {
    setForm((prev) => ({
      ...prev,
      pengalaman: prev.pengalaman.filter((_, i) => i !== index),
    }));
  };

  const handleSave = async () => {
    if (!form.profilSingkat.trim()) {
      Alert.alert('Validasi', 'Profil singkat wajib diisi.');
      return;
    }

    setSaving(true);
    try {
      await saveCv(form);
      Alert.alert('Berhasil', 'Data CV berhasil disimpan.', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch {
      Alert.alert('Gagal', 'Tidak dapat menyimpan CV.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <EditFormLayout
      title="Edit CV"
      subtitle="Profil, skill, organisasi & pengalaman"
      onSave={handleSave}
      saving={saving}
    >
      <Input
        label="Profil Singkat"
        value={form.profilSingkat}
        onChangeText={(v) => setForm((p) => ({ ...p, profilSingkat: v }))}
        multiline
      />
      <Input
        label="LinkedIn"
        value={form.linkedin}
        onChangeText={(v) => setForm((p) => ({ ...p, linkedin: v }))}
        autoCapitalize="none"
      />
      <Input
        label="Soft Skill (pisahkan koma)"
        value={form.softSkill.join(', ')}
        onChangeText={(v) =>
          setForm((p) => ({ ...p, softSkill: splitList(v) }))
        }
      />
      <Input
        label="Hard Skill (pisahkan koma)"
        value={form.hardSkill.join(', ')}
        onChangeText={(v) =>
          setForm((p) => ({ ...p, hardSkill: splitList(v) }))
        }
      />

      <SectionTitle title="Organisasi" />
      {form.organisasi.map((o, i) => (
        <View
          key={`org-${i}`}
          style={[styles.block, { borderColor: theme.border }]}
        >
          <Input
            label="Nama Organisasi"
            value={o.name}
            onChangeText={(v) => updateOrg(i, 'name', v)}
          />
          <Input
            label="Peran"
            value={o.role}
            onChangeText={(v) => updateOrg(i, 'role', v)}
          />
          <Input
            label="Periode"
            value={o.periode}
            onChangeText={(v) => updateOrg(i, 'periode', v)}
          />
          <Button
            title="Hapus"
            onPress={() => removeOrg(i)}
            variant="danger"
            style={styles.deleteBtn}
          />
        </View>
      ))}
      <Button title="+ Tambah Organisasi" onPress={addOrg} variant="secondary" />

      <SectionTitle title="Pengalaman" />
      {form.pengalaman.map((p, i) => (
        <View
          key={`exp-${i}`}
          style={[styles.block, { borderColor: theme.border }]}
        >
          <Input
            label="Posisi / Judul"
            value={p.title}
            onChangeText={(v) => updateExp(i, 'title', v)}
          />
          <Input
            label="Perusahaan / Instansi"
            value={p.company}
            onChangeText={(v) => updateExp(i, 'company', v)}
          />
          <Input
            label="Periode"
            value={p.periode}
            onChangeText={(v) => updateExp(i, 'periode', v)}
          />
          <Input
            label="Deskripsi"
            value={p.desc}
            onChangeText={(v) => updateExp(i, 'desc', v)}
            multiline
          />
          <Button
            title="Hapus"
            onPress={() => removeExp(i)}
            variant="danger"
            style={styles.deleteBtn}
          />
        </View>
      ))}
      <Button title="+ Tambah Pengalaman" onPress={addExp} variant="secondary" />
    </EditFormLayout>
  );
}

const styles = StyleSheet.create({
  block: {
    borderTopWidth: 1,
    paddingTop: LAYOUT.padding,
    marginTop: 8,
  },
  deleteBtn: { marginBottom: 8 },
});
