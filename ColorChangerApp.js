// ColorChangerApp.js
import React, { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';

const ColorChangerApp = () => {
  const [backgroundColor, setBackgroundColor] = useState('white');

  const setLightBlue = () => {
    setBackgroundColor('lightblue');
  };

  const setLightGreen = () => {
    setBackgroundColor('lightgreen');
  };

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Button title="Set Light Blue" onPress={setLightBlue} />
      <Button title="Set Light Green" onPress={setLightGreen} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ColorChangerApp;
