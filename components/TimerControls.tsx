import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

interface TimerControlsProps {
  timeLeft: number;
  isPlaying: boolean;
  onPlayPause: () => void;
  onReset: () => void;
}

export default function TimerControls({ timeLeft, isPlaying, onPlayPause, onReset }: TimerControlsProps) {
  // Formata o tempo (ex: 300 segundos -> 05:00)
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return (
    <View style={styles.container}>
      <Text style={styles.timerText}>{formattedTime}</Text>
      
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.button} onPress={onPlayPause}>
          <Text style={styles.buttonText}>{isPlaying ? 'Pausar' : 'Iniciar'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.resetButton]} onPress={onReset}>
          <Text style={styles.buttonText}>Reiniciar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 60,
  },
  timerText: {
    fontSize: 64,
    color: '#FFFFFF',
    fontWeight: '300',
    marginBottom: 30,
    fontVariant: ['tabular-nums'],
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: 20,
  },
  button: {
    backgroundColor: '#4A90E2',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    elevation: 3, // Sombra no Android
    shadowColor: '#000', // Sombra no iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  resetButton: {
    backgroundColor: '#34495E',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
