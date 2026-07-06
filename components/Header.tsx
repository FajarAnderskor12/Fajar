import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import HeaderSettingsMenu from './HeaderSettingsMenu';
import ThemeToggle from './ThemeToggle';

type Props = {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  showThemeToggle?: boolean;
  showLogout?: boolean;
};

export default function Header({
  title,
  subtitle,
  showBack = false,
  showThemeToggle = true,
  showLogout = true,
}: Props) {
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
        {showBack ? (
          <Pressable onPress={() => router.back()} style={styles.iconBtn}>
            <Ionicons name="arrow-back" size={22} color={theme.white} />
          </Pressable>
        ) : showThemeToggle ? (
          <ThemeToggle />
        ) : (
          <View style={styles.placeholder} />
        )}

        <View style={styles.center}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>

        <View style={styles.right}>
          {showBack && showThemeToggle ? <ThemeToggle /> : null}
          {showLogout ? <HeaderSettingsMenu /> : <View style={styles.placeholder} />}
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    paddingHorizontal: LAYOUT.padding,
    paddingVertical: LAYOUT.padding,
    borderBottomLeftRadius: LAYOUT.headerRadius,
    borderBottomRightRadius: LAYOUT.headerRadius,
    elevation: 6,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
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
  placeholder: { width: 40 },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minWidth: 40,
    justifyContent: 'flex-end',
  },
  center: { flex: 1, alignItems: 'center' },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 2,
  },
});
