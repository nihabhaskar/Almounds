import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import TruckInfo from './src/pages/TruckInfo';

export default function App() {
  return (
    <View style={styles.container}>
      <TruckInfo />
    </View>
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
