import Axios from 'axios';
import Button from '@/components/Button';
import RecipeHeader from '@/components/RecipeHeader';
import TagItem from '@/components/TagItem';
import { COLOR } from '@/constants/color';
import { LAYOUT } from '@/constants/layout';
import { useRequireAuth } from '@/hooks/useRequireAuth';
import { useTheme } from '@/hooks/useTheme';
import { Recipe } from '@/types/recipe';
import { Link, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PraktikumScreen() {
  useRequireAuth();
  const { theme } = useTheme();
  const router = useRouter();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTag, setActiveTag] = useState<string>('All');

  const dummyTags = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Dessert'];

  const getRecipes = async () => {
    try {
      setLoading(true);
      const response = await Axios.get('https://dummyjson.com/recipes');
      setRecipes(response.data.recipes);
    } catch (error) {
      console.error('Gagal mengambil list resep:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRecipes();
  }, []);

  const featuredRecipe = recipes[0];

  const otherRecipes = recipes.slice(1).filter((recipe) => {
    if (activeTag === 'All') return true;
    return recipe.tags?.some(
      (tag) => tag.toLowerCase() === activeTag.toLowerCase()
    );
  });

  const renderHorizontalItem = ({ item }: { item: Recipe }) => (
    <View style={styles.horizontalCard}>
      <Image source={{ uri: item.image }} style={styles.horizontalCardImage} />
      <View style={styles.cardInfoContainer}>
        <Text style={styles.horizontalRecipeTitle} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.cookTimeText}>⏱️ {item.cookTimeMinutes} menit</Text>
        <Link style={styles.recipeLink} href={`/recipe/${item.id}`}>
          Lihat Detail →
        </Link>
      </View>
    </View>
  );

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: theme.background }]}
      edges={['top']}
    >
      <RecipeHeader title="Praktikum Kelas" />

      {loading ? (
        <ActivityIndicator
          size="large"
          color={theme.primary}
          style={styles.loader}
        />
      ) : (
        <ScrollView
          style={styles.mainContainer}
          showsVerticalScrollIndicator={false}
        >
          <Text style={[styles.pageTitle, { color: theme.text }]}>
            Featured Recipe
          </Text>

          <FlatList
            data={dummyTags}
            renderItem={({ item }) => (
              <TagItem
                name={item}
                isActive={item === activeTag}
                onPress={() => setActiveTag(item)}
                variant="onBlue"
              />
            )}
            keyExtractor={(item) => item}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tagsListContainer}
          />

          {featuredRecipe && (
            <View style={styles.featuredCard}>
              <Image
                source={{ uri: featuredRecipe.image }}
                style={styles.featuredCardImage}
              />
              <View style={styles.cardInfoContainer}>
                <Text style={styles.recipeTitle}>{featuredRecipe.name}</Text>
                <Text style={styles.cookTimeText}>
                  ⏱️ {featuredRecipe.cookTimeMinutes} menit
                </Text>
                <View style={styles.linkRow}>
                  <Link
                    style={styles.recipeLink}
                    href={`/recipe/${featuredRecipe.id}`}
                  >
                    Lihat Detail →
                  </Link>
                </View>
              </View>
            </View>
          )}

          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Resep Lainnya
          </Text>

          <Button
            title="Lihat Semua Resep →"
            onPress={() => router.push('/(tabs)/recipe')}
            variant="secondary"
            style={styles.seeAllBtn}
          />

          {otherRecipes.length > 0 ? (
            <FlatList
              data={otherRecipes}
              renderItem={renderHorizontalItem}
              keyExtractor={(item) => item.id.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalListContainer}
            />
          ) : (
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              Tidak ada resep untuk kategori ini.
            </Text>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  loader: { flex: 1 },
  mainContainer: {
    flex: 1,
    paddingHorizontal: LAYOUT.padding,
    paddingTop: 8,
  },
  tagsListContainer: {
    marginBottom: 16,
    paddingVertical: 4,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
    marginBottom: 8,
  },
  seeAllBtn: {
    marginBottom: 12,
  },
  emptyText: {
    fontStyle: 'italic',
    marginBottom: 30,
  },
  featuredCard: {
    backgroundColor: COLOR.white,
    borderRadius: LAYOUT.radius,
    width: '100%',
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: COLOR.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  featuredCardImage: {
    width: '100%',
    height: 180,
  },
  horizontalListContainer: {
    paddingBottom: 32,
  },
  horizontalCard: {
    backgroundColor: COLOR.white,
    borderRadius: LAYOUT.radius,
    width: 168,
    marginRight: 12,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: COLOR.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  horizontalCardImage: {
    width: '100%',
    height: 110,
  },
  cardInfoContainer: {
    padding: 12,
    gap: 4,
  },
  recipeTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLOR.text,
  },
  horizontalRecipeTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLOR.text,
  },
  cookTimeText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLOR.secondary,
  },
  linkRow: {
    marginTop: 6,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: COLOR.border,
  },
  recipeLink: {
    fontSize: 14,
    fontWeight: '600',
    color: COLOR.primary,
    textAlign: 'right',
  },
});
