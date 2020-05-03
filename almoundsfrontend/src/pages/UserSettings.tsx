import React from 'react';
import {StyleSheet, View, Text} from 'react-native';

export default function UserSettings({navigation}) { 
    return (
        <View>
            <Text style={styles.container}>This is the forgot password page!</Text>
        </View>
    );
};
const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#000',
      alignItems: 'center',
      justifyContent: 'center',
    },
  });