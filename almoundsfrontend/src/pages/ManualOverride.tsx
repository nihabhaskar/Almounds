import React from 'react';
import {StyleSheet, View, Text} from 'react-native';

export default function ManualOverride({navigation}) { 
    return (
        <View style={styles.container}>
            <Text>This is the Manual Override Page</Text>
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