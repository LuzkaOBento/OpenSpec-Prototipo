import { StatusBar } from 'expo-status-bar';
import React, { useState, useEffect } from 'react';
import { StyleSheet, View, SafeAreaView } from 'react-native';
import BreathingCircle from './components/BreathingCircle';
import TimerControls from './components/TimerControls';

const INITIAL_TIME = 300; // 5 minutos em segundos

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;

    if (isPlaying && timeLeft > 0) {
      intervalId = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Quando o timer acaba
      setIsPlaying(false);
      // Aqui poderíamos adicionar um som ou notificação
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isPlaying, timeLeft]);

  const handlePlayPause = () => {
    // Se o timer já acabou, reiniciamos e começamos
    if (timeLeft === 0) {
      setTimeLeft(INITIAL_TIME);
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setTimeLeft(INITIAL_TIME);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      <View style={styles.circleContainer}>
        <BreathingCircle isPlaying={isPlaying && timeLeft > 0} />
      </View>

      <View style={styles.controlsContainer}>
        <TimerControls 
          timeLeft={timeLeft} 
          isPlaying={isPlaying} 
          onPlayPause={handlePlayPause}
          onReset={handleReset}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A2E', // Fundo escuro e calmo
  },
  circleContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlsContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
});
