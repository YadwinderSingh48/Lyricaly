import React, { FC, memo, useEffect } from 'react';
import { LayoutChangeEvent } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import styles from './styles';

interface LyricsLineProps {
  text: string;
  onLayout?: (event: LayoutChangeEvent) => void;
  index: number;
  currentActiveIndex: number;
}

const LyricsLine: FC<LyricsLineProps> = ({
  text,
  onLayout,
  index,
  currentActiveIndex,
}) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(index === currentActiveIndex ? 1 : 0, {
      duration: 380,
      easing: Easing.out(Easing.cubic),
    });
  }, [currentActiveIndex, index, progress]);

  const activeIndex = useSharedValue(0);

  useEffect(() => {
    activeIndex.value = withSpring(currentActiveIndex, {
      damping: 18,
      stiffness: 130,
      mass: 0.9,
    });
  }, [activeIndex, currentActiveIndex]);

  const animatedContainer = useAnimatedStyle(() => {
    const distance = Math.abs(index - activeIndex.value);
    const scale = interpolate(
      distance,
      [0, 1, 2],
      [1.025, 1.008, 1],
      'clamp'
    );
    const opacity = interpolate(
      distance,
      [0, 2, 4],
      [1, 0.72, 0.42],
      'clamp'
    );

    return {
      transform: [{ scale }],
      opacity,
    };
  });

  const animatedText = useAnimatedStyle(() => {
    return {
      color: interpolateColor(
        progress.value,
        [0, 1],
        ['#ffffff69', '#ffffff']
      ),
    };
  });

  return (
    <Animated.View onLayout={onLayout} style={[styles.container, animatedContainer]}>
      <Animated.Text style={[styles.text, animatedText]}>
        {text}
      </Animated.Text>
    </Animated.View>
  );
};

export default memo(LyricsLine)