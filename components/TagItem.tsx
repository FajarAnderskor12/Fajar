import { COLOR } from '@/constants/color';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

interface Props {
  name: string;
  isActive: boolean;
  onPress: () => void;
  variant?: 'onBlue' | 'default';
}

const TagItem: React.FC<Props> = ({
  name,
  isActive,
  onPress,
  variant = 'default',
}) => {
  const isOnBlue = variant === 'onBlue';

  return (
    <TouchableOpacity
      style={[
        styles.tag,
        isOnBlue
          ? isActive
            ? styles.activeOnBlue
            : styles.inactiveOnBlue
          : isActive
            ? styles.activeDefault
            : styles.inactiveDefault,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text
        style={[
          styles.text,
          isOnBlue
            ? isActive
              ? styles.textActiveOnBlue
              : styles.textInactiveOnBlue
            : isActive
              ? styles.textActiveDefault
              : styles.textInactiveDefault,
        ]}
      >
        {name}
      </Text>
    </TouchableOpacity>
  );
};

export default TagItem;

const styles = StyleSheet.create({
  tag: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  inactiveOnBlue: {
    backgroundColor: COLOR.white,
    borderWidth: 1,
    borderColor: COLOR.border,
  },
  activeOnBlue: {
    backgroundColor: COLOR.primary,
  },
  inactiveDefault: {
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  activeDefault: {
    backgroundColor: COLOR.white,
  },
  text: { fontSize: 13, fontWeight: '600' },
  textInactiveOnBlue: { color: COLOR.primary },
  textActiveOnBlue: { color: COLOR.white },
  textInactiveDefault: { color: COLOR.white },
  textActiveDefault: { color: COLOR.primary },
});
