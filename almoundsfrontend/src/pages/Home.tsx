import React from 'react';
import {StyleSheet, View, Text} from 'react-native';

export default function Home({navigation}) { 
    return (
        <View style={styles.container}>
            <Text>This is the Home Page, I am going to start working on this lol</Text>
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