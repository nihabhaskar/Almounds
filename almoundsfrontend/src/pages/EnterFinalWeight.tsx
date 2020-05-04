import React from 'react';
import {StyleSheet, View, Text} from 'react-native';

export default function EnterFinalWeight({navigation}) { 
    return (
        <View style={styles.container}>
            <Text>This is the Enter Final Weight Page</Text>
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