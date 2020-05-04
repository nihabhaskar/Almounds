import React from 'react';
import {StyleSheet, View, Text} from 'react-native';

export default function EmptyCell({navigation}) { 
    return (
        <View style={styles.container}>
            <Text>This is the Empty Cell Page</Text>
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