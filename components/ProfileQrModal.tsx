import { useTheme } from '@/hooks/useTheme';
import { LAYOUT } from '@/constants/layout';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Modal,
  Pressable,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';

type Props = {
  visible: boolean;
  onClose: () => void;
  value: string;
  title: string;
  subtitle: string;
};

export default function ProfileQrModal({
  visible,
  onClose,
  value,
  title,
  subtitle,
}: Props) {
  const { theme } = useTheme();

  const handleShare = async () => {
    try {
      await Share.share({ message: value });
    } catch {
      // cancelled
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable
          style={[styles.card, { backgroundColor: theme.card }]}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={styles.header}>
            <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
            <Pressable onPress={onClose} hitSlop={12}>
              <Ionicons name="close" size={24} color={theme.textSecondary} />
            </Pressable>
          </View>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            {subtitle}
          </Text>

          <View style={styles.qrWrap}>
            <QRCode value={value} size={200} backgroundColor="#FFFFFF" color="#1E293B" />
          </View>

          <Text style={[styles.hint, { color: theme.textSecondary }]}>
            Scan untuk melihat NIM & kontak
          </Text>

          <Pressable
            style={[styles.shareBtn, { backgroundColor: theme.primary }]}
            onPress={handleShare}
          >
            <Ionicons name="share-outline" size={18} color="#FFF" />
            <Text style={styles.shareText}>Bagikan sebagai teks</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: LAYOUT.padding,
  },
  card: {
    borderRadius: LAYOUT.radius,
    padding: LAYOUT.padding,
    elevation: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: { fontSize: 18, fontWeight: '700' },
  subtitle: { fontSize: 13, marginBottom: 20 },
  qrWrap: {
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFF',
    borderRadius: 16,
    marginBottom: 12,
  },
  hint: { fontSize: 12, textAlign: 'center', marginBottom: 16 },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
  },
  shareText: { color: '#FFF', fontWeight: '600', fontSize: 15 },
});
