import React from 'react';
import {StyleSheet, View, Text} from 'react-native';

export default function EditPriorLoads({navigation}) { 
    return (
        <View style={styles.container}>
            <Text>This is the Edit Prior Loads Page</Text>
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