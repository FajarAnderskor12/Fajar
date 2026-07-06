import AnimatedSlideUp from '@/components/AnimatedSlideUp';
import Button from '@/components/Button';
import EmptyState from '@/components/EmptyState';
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import ActivityCard from '@/components/ActivityCard';
import { useData } from '@/context/DataContext';
import { useRequireAuth } from '@/hooks/useRequireAuth';
import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import { useRouter } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ActivitiesScreen() {
  useRequireAuth();
  const { theme } = useTheme();
  const { activities, refresh } = useData();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return activities;
    return activities.filter(
      (a) =>
        a.description.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.time.includes(q)
    );
  }, [query, activities]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  }, [refresh]);

  const renderEmpty = () => {
    if (query.trim()) {
      return (
        <EmptyState
          icon="search-outline"
          title="Tidak ditemukan"
          description={`Tidak ada aktivitas yang cocok dengan "${query}". Coba kata kunci lain.`}
        />
      );
    }

    if (activities.length === 0) {
      return (
        <EmptyState
          icon="calendar-outline"
          title="Belum ada aktivitas"
          description="Jadwal harian masih kosong. Tambahkan aktivitas kuliah dan kegiatanmu."
          actionLabel="Tambah Aktivitas"
          onAction={() => router.push('/edit/activities')}
        />
      );
    }

    return null;
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
      edges={['top']}
    >
      <Header title="Aktivitas Harian" subtitle="Kuliah & kegiatan sehari-hari" />

      <View style={styles.body}>
        <SearchBar value={query} onChangeText={setQuery} />

        <Button
          title="Edit Aktivitas"
          onPress={() => router.push('/edit/activities')}
          variant="outline"
          style={styles.editBtn}
        />

        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <AnimatedSlideUp delay={index * 40}>
              <ActivityCard item={item} />
            </AnimatedSlideUp>
          )}
          ListEmptyComponent={renderEmpty}
          contentContainerStyle={
            filtered.length === 0 ? styles.emptyList : styles.list
          }
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={theme.primary}
              colors={[theme.primary]}
            />
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  body: { flex: 1, padding: LAYOUT.padding },
  editBtn: { marginBottom: 12 },
  list: { paddingBottom: 32 },
  emptyList: { flexGrow: 1 },
});
