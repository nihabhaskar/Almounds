import React from 'react';
import {StyleSheet, View, Text} from 'react-native';

export default function Splash() { 
    return (
        <View style={styles.container}>
            <Text>Your content is loading!</Text>
        </View>
    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    }
});