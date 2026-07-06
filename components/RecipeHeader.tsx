import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import HeaderSettingsMenu from './HeaderSettingsMenu';
import ThemeToggle from './ThemeToggle';

type Props = {
  btnBack?: boolean;
  title?: string;
};

const RecipeHeader: React.FC<Props> = ({
  btnBack = false,
  title = 'Praktikum Kelas',
}) => {
  const { theme } = useTheme();
  const router = useRouter();

  return (
    <LinearGradient
      colors={theme.gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <View style={styles.row}>
        {btnBack ? (
          <Pressable onPress={() => router.back()} style={styles.iconBtn}>
            <Text style={styles.backIcon}>←</Text>
          </Pressable>
        ) : (
          <ThemeToggle />
        )}

        <Text style={styles.title}>{title}</Text>

        <View style={styles.right}>
          {btnBack ? <ThemeToggle /> : null}
          <HeaderSettingsMenu />
        </View>
      </View>
    </LinearGradient>
  );
};

export default RecipeHeader;

const styles = StyleSheet.create({
  gradient: {
    paddingHorizontal: LAYOUT.padding,
    paddingVertical: LAYOUT.padding,
    borderBottomLeftRadius: LAYOUT.headerRadius,
    borderBottomRightRadius: LAYOUT.headerRadius,
    elevation: 4,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: { fontSize: 22, color: '#FFF', fontWeight: '600' },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
    textAlign: 'center',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});
