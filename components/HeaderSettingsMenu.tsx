import { useTheme } from '@/hooks/useTheme';
import { useLogout } from '@/hooks/useLogout';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type MenuItem = {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  route?: string;
  action?: 'logout';
  destructive?: boolean;
};

const MENU_ITEMS: MenuItem[] = [
  {
    label: 'Tentang Aplikasi',
    icon: 'information-circle-outline',
    route: '/(tabs)/about',
  },
  {
    label: 'Ganti Password',
    icon: 'key-outline',
    route: '/change-password',
  },
  {
    label: 'Logout',
    icon: 'log-out-outline',
    action: 'logout',
    destructive: true,
  },
];

export default function HeaderSettingsMenu() {
  const { theme } = useTheme();
  const router = useRouter();
  const handleLogout = useLogout();
  const [visible, setVisible] = useState(false);

  const handlePress = (item: MenuItem) => {
    setVisible(false);
    if (item.action === 'logout') {
      handleLogout();
      return;
    }
    if (item.route) router.push(item.route as never);
  };

  return (
    <>
      <Pressable
        onPress={() => setVisible(true)}
        style={styles.btn}
        android_ripple={{ color: 'rgba(255,255,255,0.3)' }}
        accessibilityLabel="Pengaturan"
      >
        <Ionicons name="ellipsis-vertical" size={22} color="#FFFFFF" />
      </Pressable>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setVisible(false)}>
          <View style={[styles.menu, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
            <View style={[styles.menuHeader, { borderBottomColor: theme.border }]}>
              <Ionicons name="settings-outline" size={18} color={theme.primary} />
              <Text style={[styles.menuTitle, { color: theme.text }]}>Pengaturan</Text>
            </View>

            {MENU_ITEMS.map((item, index) => (
              <Pressable
                key={item.label}
                style={[
                  styles.menuItem,
                  index < MENU_ITEMS.length - 1 && {
                    borderBottomWidth: 1,
                    borderBottomColor: theme.border,
                  },
                ]}
                onPress={() => handlePress(item)}
              >
                <Ionicons
                  name={item.icon}
                  size={20}
                  color={item.destructive ? theme.danger : theme.primary}
                />
                <Text
                  style={[
                    styles.menuLabel,
                    { color: item.destructive ? theme.danger : theme.text },
                  ]}
                >
                  {item.label}
                </Text>
                <Ionicons
                  name="chevron-forward"
                  size={16}
                  color={theme.textSecondary}
                />
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 56,
    paddingRight: 16,
  },
  menu: {
    width: 240,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 8,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  menuHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  menuTitle: { fontSize: 14, fontWeight: '700' },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  menuLabel: { flex: 1, fontSize: 15, fontWeight: '600' },
});
