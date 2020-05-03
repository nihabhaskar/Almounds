import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AlmoundsNavigator from './src/navigation/navigation';

export default function App() {
  return (
    <AlmoundsNavigator />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
