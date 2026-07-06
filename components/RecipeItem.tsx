import { COLOR } from '@/constants/color';
import { LAYOUT } from '@/constants/layout';
import { Link } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { Recipe } from '@/types/recipe';

interface Props {
  item: Recipe;
}

const RecipeItem: React.FC<Props> = ({ item }) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.time}>⏱️ {item.cookTimeMinutes} menit</Text>
        <Link style={styles.link} href={`/recipe/${item.id}`}>
          Lihat Detail →
        </Link>
      </View>
    </View>
  );
};

export default RecipeItem;

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLOR.white,
    borderRadius: LAYOUT.radius,
    overflow: 'hidden',
    elevation: 3,
    flex: 1,
    shadowColor: COLOR.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  image: {
    width: '100%',
    height: 120,
  },
  info: {
    padding: 12,
    gap: 4,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: COLOR.text,
  },
  time: {
    fontSize: 12,
    fontWeight: '600',
    color: COLOR.secondary,
  },
  link: {
    fontSize: 13,
    fontWeight: '600',
    color: COLOR.primary,
    textAlign: 'right',
    marginTop: 4,
  },
});
