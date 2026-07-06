import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, View } from 'react-native';

type Props = {
  source: ImageSourcePropType;
  size?: number;
  borderColor?: string;
};

export default function Avatar({ source, size = 120, borderColor }: Props) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.ring,
        {
          width: size + 8,
          height: size + 8,
          borderRadius: (size + 8) / 2,
          borderColor: borderColor ?? theme.secondary,
        },
      ]}
    >
      <Image
        source={source}
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
