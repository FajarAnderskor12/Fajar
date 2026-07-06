import Button from '@/components/Button';
import EditFormLayout from '@/components/EditFormLayout';
import Input from '@/components/Input';
import { ActivityItem } from '@/data/activities';
import { useData } from '@/context/DataContext';
import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const CATEGORY_OPTIONS = ['Pagi', 'Ibadah', 'Kuliah', 'Istirahat', 'Belajar', 'Personal', 'Malam'];
const COLOR_OPTIONS = ['#F59E0B', '#6366F1', '#EF4444', '#2563EB', '#8B5CF6', '#10B981', '#F97316', '#EC4899', '#64748B'];

function newActivity(): ActivityItem {
  return {
    id: Date.now().toString(),
    time: '00.00',
    description: 'Aktivitas Baru',
    icon: 'time-outline',
    color: '#2563EB',
    category: 'Personal',
  };
}

export default function EditActivitiesScreen() {
  const { activities, saveActivities } = useData();
  const { theme } = useTheme();
  const router = useRouter();
  const [items, setItems] = useState<ActivityItem[]>(activities);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setItems(activities);
  }, [activities]);

  const updateItem = (id: string, patch: Partial<ActivityItem>) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const removeItem = (id: string) => {
    Alert.alert('Hapus', 'Hapus aktivitas ini?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: () => {
          setItems((prev) => prev.filter((i) => i.id !== id));
          if (expandedId === id) setExpandedId(null);
        },
      },
    ]);
  };

  const handleSave = async () => {
    const invalid = items.find((i) => !i.time.trim() || !i.description.trim());
    if (invalid) {
      Alert.alert('Validasi', 'Jam dan deskripsi aktivitas wajib diisi.');
      return;
    }

    const sorted = [...items].sort((a, b) => a.time.localeCompare(b.time));
    setSaving(true);
    try {
      await saveActivities(sorted);
      Alert.alert('Berhasil', 'Aktivitas harian berhasil disimpan.', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch {
      Alert.alert('Gagal', 'Tidak dapat menyimpan aktivitas.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <EditFormLayout
      title="Edit Aktivitas"
      subtitle="Jadwal harian kuliah & kegiatan"
      onSave={handleSave}
      saving={saving}
    >
      <Button
        title="+ Tambah Aktivitas"
        onPress={() => {
          const item = newActivity();
          setItems((prev) => [...prev, item]);
          setExpandedId(item.id);
        }}
        variant="secondary"
        style={styles.addBtn}
      />

      {items.map((item) => {
        const expanded = expandedId === item.id;
        return (
          <View
            key={item.id}
            style={[
              styles.card,
              { backgroundColor: theme.background, borderColor: theme.border },
            ]}
          >
            <Pressable
              style={styles.cardHeader}
              onPress={() => setExpandedId(expanded ? null : item.id)}
            >
              <View style={[styles.dot, { backgroundColor: item.color }]}>
                <Ionicons name={item.icon} size={16} color="#FFF" />
              </View>
              <View style={styles.cardInfo}>
                <Text style={[styles.time, { color: item.color }]}>{item.time}</Text>
                <Text style={[styles.desc, { color: theme.text }]}>
                  {item.description}
                </Text>
              </View>
              <Ionicons
                name={expanded ? 'chevron-up' : 'chevron-down'}
                size={20}
                color={theme.textSecondary}
              />
            </Pressable>

            {expanded && (
              <View style={styles.form}>
                <Input
                  label="Jam (contoh: 08.00)"
                  value={item.time}
                  onChangeText={(v) => updateItem(item.id, { time: v })}
                />
                <Input
                  label="Aktivitas"
                  value={item.description}
                  onChangeText={(v) => updateItem(item.id, { description: v })}
                />
                <Input
                  label="Kategori"
                  value={item.category}
                  onChangeText={(v) => updateItem(item.id, { category: v })}
                  placeholder={CATEGORY_OPTIONS.join(', ')}
                />
                <Text style={[styles.label, { color: theme.text }]}>Warna</Text>
                <View style={styles.colors}>
                  {COLOR_OPTIONS.map((c) => (
                    <Pressable
                      key={c}
                      style={[
                        styles.colorDot,
                        { backgroundColor: c },
                        item.color === c && styles.colorSelected,
                      ]}
                      onPress={() => updateItem(item.id, { color: c })}
                    />
                  ))}
                </View>
                <Button
                  title="Hapus Aktivitas"
                  onPress={() => removeItem(item.id)}
                  variant="danger"
                  style={styles.deleteBtn}
                />
              </View>
            )}
          </View>
        );
      })}
    </EditFormLayout>
  );
}

const styles = StyleSheet.create({
  addBtn: { marginBottom: LAYOUT.margin },
  card: {
    borderRadius: LAYOUT.radius,
    borderWidth: 1,
    marginBottom: 12,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  dot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInfo: { flex: 1 },
  time: { fontSize: 13, fontWeight: '700' },
  desc: { fontSize: 15, fontWeight: '600', marginTop: 2 },
  form: { paddingHorizontal: 14, paddingBottom: 14 },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 8 },
  colors: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 12 },
  colorDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  colorSelected: {
    borderWidth: 3,
    borderColor: '#FFF',
    elevation: 3,
  },
  deleteBtn: { marginTop: 4 },
});
