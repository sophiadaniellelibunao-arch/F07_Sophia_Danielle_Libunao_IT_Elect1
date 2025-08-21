// App.js
import React from 'react';
import { View, StyleSheet } from 'react-native';
import ColorChangerApp from './ColorChangerApp';
import CounterApp from './CounterApp';

const App = () => {
  return (
    <View style={styles.container}>
      <CounterApp />
      <ColorChangerApp />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
