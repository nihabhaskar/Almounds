import React from 'react';
import AlmoundsNavigator from './src/navigation/navigation';
import {YellowBox} from 'react-native';
YellowBox.ignoreWarnings(['VirtualizedLists should never be nested']);

export default function App() {
  console.disableYellowBox = true;
  return (
    <AlmoundsNavigator/>
  );
}
