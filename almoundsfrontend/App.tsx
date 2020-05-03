import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import UserSettings from './src/pages/UserSettings';

export default function App() {
  return (
    <View style={styles.container}>
      <UserSettings />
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
