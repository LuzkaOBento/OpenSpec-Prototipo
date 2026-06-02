import React, { useEffect, useRef } from 'react';
import { StyleSheet, Animated, Easing } from 'react-native';

interface BreathingCircleProps {
  isPlaying: boolean;
}

export default function BreathingCircle({ isPlaying }: BreathingCircleProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    let animation: Animated.CompositeAnimation;

    if (isPlaying) {
      // Loop infinito de animação: cresce e depois diminui
      animation = Animated.loop(
        Animated.sequence([
          Animated.timing(scaleAnim, {
            toValue: 2, // Cresce para o dobro do tamanho (inspirar)
            duration: 4000, // 4 segundos
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1, // Volta ao tamanho original (expirar)
            duration: 4000, // 4 segundos
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      );
      animation.start();
    } else {
      // Quando pausa, a animação para, mas mantemos o tamanho atual para voltar suave depois
      scaleAnim.stopAnimation();
    }

    return () => {
      if (animation) animation.stop();
    };
  }, [isPlaying, scaleAnim]);

  return (
    <Animated.View
      style={[
        styles.circle,
        {
          transform: [{ scale: scaleAnim }],
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  circle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#4A90E2', // Azul calmo
    opacity: 0.8,
  },
});
