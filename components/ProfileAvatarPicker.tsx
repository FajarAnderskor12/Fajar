import { PROFILE_PHOTO } from '@/data/profile';
import { useData } from '@/context/DataContext';
import { useTheme } from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React from 'react';
import { Alert, Image, Pressable, StyleSheet, View } from 'react-native';

type Props = {
  size?: number;
};

export default function ProfileAvatarPicker({ size = 120 }: Props) {
  const { photoUri, savePhotoUri } = useData();
  const { theme } = useTheme();

  const source = photoUri ? { uri: photoUri } : PROFILE_PHOTO;

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Izin Diperlukan', 'Izinkan akses galeri untuk upload foto.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      await savePhotoUri(result.assets[0].uri);
      Alert.alert('Berhasil', 'Foto profil diperbarui.');
    }
  };

  const removePhoto = () => {
    Alert.alert('Hapus Foto', 'Kembalikan ke foto default?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: () => savePhotoUri(null),
      },
    ]);
  };

  return (
    <Pressable onPress={pickImage} onLongPress={removePhoto}>
      <View
        style={[
          styles.ring,
          {
            width: size + 8,
            height: size + 8,
            borderRadius: (size + 8) / 2,
            borderColor: theme.secondary,
          },
        ]}
      >
        <Image
          source={source}
          style={{ width: size, height: size, borderRadius: size / 2 }}
        />
        <View style={[styles.badge, { backgroundColor: theme.primary }]}>
          <Ionicons name="camera" size={14} color="#FFF" />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  ring: {
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFF',
  },
});
