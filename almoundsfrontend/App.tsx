import React from 'react';
import AlmoundsNavigator from './src/navigation/navigation';
import FlashMessage from "react-native-flash-message";
import { View, StyleSheet } from 'react-native'


export default function App() {
  console.disableYellowBox = true;
  return (
      <View style={styles.container}>
        <AlmoundsNavigator />
        <FlashMessage position="top" />
      </View>
      
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
  },
});


