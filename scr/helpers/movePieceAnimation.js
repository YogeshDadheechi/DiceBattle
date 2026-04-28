import { Animated, Easing } from 'react-native';

export const movePieceAnimation = (animatedValue, toValue, duration = 200) => {
  return Animated.timing(animatedValue, {
    toValue,
    duration,
    easing: Easing.linear,
    useNativeDriver: true,
  });
};
