import { APP_LOGO } from '@/data/profile';
import React, { useEffect } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const SIZES = {
  normal: { logo: 96, ring: 128 },
  large: { logo: 120, ring: 160 },
};

type Props = {
  size?: 'normal' | 'large';
  onPress?: () => void;
  disabled?: boolean;
};

export default function AnimatedLoginLogo({
  size = 'normal',
  onPress,
  disabled = false,
}: Props) {
  const { logo: LOGO_SIZE, ring: RING_SIZE } = SIZES[size];
  const scale = useSharedValue(0.3);
  const floatY = useSharedValue(0);
  const ringRotate = useSharedValue(0);
  const pulseScale = useSharedValue(1);
  const glowOpacity = useSharedValue(0.4);
  const tapScale = useSharedValue(1);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 11, stiffness: 90 });
    floatY.value = withRepeat(
      withSequence(
        withTiming(-8, { duration: 1800, easing: Easing.inOut(Easing.sin) }),
        withTiming(8, { duration: 1800, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
    ringRotate.value = withRepeat(
      withTiming(360, { duration: 9000, easing: Easing.linear }),
      -1,
      false
    );
    pulseScale.value = withRepeat(
      withSequence(
        withTiming(1.12, { duration: 1400, easing: Easing.out(Easing.quad) }),
        withTiming(1, { duration: 1400, easing: Easing.in(Easing.quad) })
      ),
      -1,
      true
    );
    glowOpacity.value = withRepeat(
      withSequence(
        withTiming(0.85, { duration: 1400 }),
        withTiming(0.35, { duration: 1400 })
      ),
      -1,
      true
    );
  }, [floatY, glowOpacity, pulseScale, ringRotate, scale]);

  const logoWrapStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value * tapScale.value },
      { translateY: floatY.value },
    ],
  }));

  const ringStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${ringRotate.value}deg` }, { scale: pulseScale.value }],
    opacity: glowOpacity.value,
  }));

  const innerRingStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: `${-ringRotate.value * 0.6}deg` },
      { scale: 1 + (pulseScale.value - 1) * 0.5 },
    ],
  }));

  const handlePressIn = () => {
    if (!disabled && onPress) {
      tapScale.value = withSpring(0.92, { damping: 14 });
    }
  };

  const handlePressOut = () => {
    tapScale.value = withSpring(1, { damping: 14 });
  };

  const content = (
    <Animated.View
      style={[
        styles.wrap,
        { width: RING_SIZE + 24, height: RING_SIZE + 24 },
        logoWrapStyle,
      ]}
    >
      <Animated.View
        style={[
          styles.outerRing,
          { width: RING_SIZE, height: RING_SIZE, borderRadius: RING_SIZE / 2 },
          ringStyle,
        ]}
      />
      <Animated.View
        style={[
          styles.innerRing,
          {
            width: RING_SIZE - 18,
            height: RING_SIZE - 18,
            borderRadius: (RING_SIZE - 18) / 2,
          },
          innerRingStyle,
        ]}
      />

      <View
        style={[
          styles.logoCircle,
          {
            width: LOGO_SIZE,
            height: LOGO_SIZE,
            borderRadius: LOGO_SIZE / 2,
          },
        ]}
      >
        <Image
          source={APP_LOGO}
          style={[
            styles.logo,
            { width: LOGO_SIZE, height: LOGO_SIZE, borderRadius: LOGO_SIZE / 2 },
          ]}
        />
      </View>
    </Animated.View>
  );

  if (onPress && !disabled) {
    return (
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        accessibilityLabel="Ketuk logo untuk masuk"
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  outerRing: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.55)',
    borderStyle: 'dashed',
  },
  innerRing: {
    position: 'absolute',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  logoCircle: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.9)',
  },
  logo: {},
});
