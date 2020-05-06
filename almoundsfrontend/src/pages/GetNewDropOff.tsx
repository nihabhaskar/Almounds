import React from 'react';
import {StyleSheet, View, Text} from 'react-native';

export default function GetNewDropOff({navigation}) { 
    return (
        <View style={styles.container}>
            <Text>This is the Get New Dropoff Page</Text>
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
