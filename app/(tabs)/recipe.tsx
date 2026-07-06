import axios from 'axios';
import RecipeHeader from '@/components/RecipeHeader';
import RecipeItem from '@/components/RecipeItem';
import TagItem from '@/components/TagItem';
import { LAYOUT } from '@/constants/layout';
import { useRequireAuth } from '@/hooks/useRequireAuth';
import { useTheme } from '@/hooks/useTheme';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const RecipeScreen = () => {
  useRequireAuth();
  const { theme } = useTheme();
  const [recipes, setRecipes] = useState<any[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTag, setActiveTag] = useState<string>('');

  const getRecipes = async () => {
    try {
      const { data } = await axios.get(
        'https://dummyjson.com/recipes?limit=50&select=id,name,image,cookTimeMinutes,tags'
      );
      setRecipes(data.recipes);
    } catch (error) {
      console.error('Gagal mengambil data resep:', error);
    }
  };

  const getTags = async () => {
    try {
      const { data } = await axios.get('https://dummyjson.com/recipes/tags');
      setTags(data);
    } catch (error) {
      console.error('Gagal mengambil data tags:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRecipes();
    getTags();
  }, []);

  const filteredRecipes =
    activeTag === ''
      ? recipes
      : recipes.filter((r) => r.tags?.includes(activeTag));

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: theme.background }]}
      edges={['top']}
    >
      <RecipeHeader btnBack title="Semua Resep — Praktikum" />

      {loading ? (
        <ActivityIndicator
          size="large"
          color={theme.primary}
          style={styles.loader}
        />
      ) : (
        <View style={styles.body}>
          <View style={styles.tagsWrapper}>
            <FlatList
              data={tags}
              renderItem={({ item }) => (
                <TagItem
                  name={item}
                  isActive={item === activeTag}
                  onPress={() =>
                    setActiveTag((prev) => (prev === item ? '' : item))
                  }
                  variant="onBlue"
                />
              )}
              keyExtractor={(item) => item}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.tagsList}
            />
          </View>

          <FlatList
            data={filteredRecipes}
            renderItem={({ item }) => (
              <View style={styles.recipeColumn}>
                <RecipeItem item={item} />
              </View>
            )}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={styles.columnWrapper}
            contentContainerStyle={styles.recipesList}
            showsVerticalScrollIndicator={false}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1 },
  loader: { flex: 1 },
  body: { flex: 1 },
  tagsWrapper: {
    marginVertical: 8,
    paddingHorizontal: LAYOUT.padding,
  },
  tagsList: {
    gap: 8,
    paddingRight: LAYOUT.padding,
  },
  columnWrapper: {
    gap: 12,
    paddingHorizontal: LAYOUT.padding,
  },
  recipesList: {
    gap: 12,
    paddingBottom: 24,
    paddingTop: 4,
  },
  recipeColumn: {
    flex: 1,
    maxWidth: '50%',
  },
});

export default RecipeScreen;
