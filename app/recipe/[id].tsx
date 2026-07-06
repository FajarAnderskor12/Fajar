import axios from 'axios';
import RecipeHeader from '@/components/RecipeHeader';
import { COLOR } from '@/constants/color';
import { LAYOUT } from '@/constants/layout';
import { useTheme } from '@/hooks/useTheme';
import { Recipe } from '@/types/recipe';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RecipeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { theme } = useTheme();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const { data } = await axios.get(`https://dummyjson.com/recipes/${id}`);
        setRecipe(data);
      } catch (error) {
        console.error('Gagal mengambil detail resep:', error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchRecipe();
  }, [id]);

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: theme.background }]}
      edges={['top']}
    >
      <RecipeHeader btnBack title="Detail Resep" />

      {loading ? (
        <ActivityIndicator
          size="large"
          color={theme.primary}
          style={styles.loader}
        />
      ) : recipe ? (
        <ScrollView
          contentContainerStyle={styles.container}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.card}>
            <Image source={{ uri: recipe.image }} style={styles.image} />
            <Text style={[styles.title, { color: theme.text }]}>
              {recipe.name}
            </Text>

            <View style={styles.metaRow}>
              <Text style={styles.meta}>⏱️ {recipe.cookTimeMinutes} menit</Text>
              <Text style={styles.meta}>🍽️ {recipe.servings} porsi</Text>
              <Text style={styles.meta}>⭐ {recipe.rating}</Text>
            </View>

            {recipe.tags && (
              <View style={styles.tagsRow}>
                {recipe.tags.map((tag) => (
                  <View key={tag} style={styles.tagChip}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
            )}

            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Bahan-bahan
            </Text>
            {recipe.ingredients?.map((item, index) => (
              <Text
                key={index}
                style={[styles.listItem, { color: theme.textSecondary }]}
              >
                • {item}
              </Text>
            ))}

            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Cara Membuat
            </Text>
            {recipe.instructions?.map((step, index) => (
              <Text
                key={index}
                style={[styles.step, { color: theme.textSecondary }]}
              >
                {index + 1}. {step}
              </Text>
            ))}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: theme.textSecondary }]}>
            Resep tidak ditemukan.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  loader: { flex: 1 },
  container: {
    padding: LAYOUT.padding,
    paddingBottom: 32,
  },
  card: {
    backgroundColor: COLOR.white,
    borderRadius: LAYOUT.radius,
    overflow: 'hidden',
    paddingBottom: 20,
    elevation: 4,
    shadowColor: COLOR.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  image: {
    width: '100%',
    height: 220,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    padding: LAYOUT.padding,
    paddingBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    paddingHorizontal: LAYOUT.padding,
    marginBottom: 12,
  },
  meta: {
    fontSize: 13,
    color: COLOR.secondary,
    fontWeight: '600',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: LAYOUT.padding,
    marginBottom: 16,
  },
  tagChip: {
    backgroundColor: COLOR.backgroundLight,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLOR.border,
  },
  tagText: {
    fontSize: 12,
    color: COLOR.primary,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    paddingHorizontal: LAYOUT.padding,
    marginTop: 8,
    marginBottom: 8,
  },
  listItem: {
    fontSize: 14,
    paddingHorizontal: LAYOUT.padding,
    marginBottom: 4,
    lineHeight: 22,
  },
  step: {
    fontSize: 14,
    paddingHorizontal: LAYOUT.padding,
    marginBottom: 10,
    lineHeight: 22,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: { fontSize: 16 },
});
