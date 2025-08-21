import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CounterApp from './CounterApp';
import ColorChangerApp from './ColorChangerApp';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My React Native Apps</Text>
      
      {/* Counter App */}
      <CounterApp />

      {/* Color Changer App */}
      <ColorChangerApp />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

