import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import { Button } from 'native-base';

export default function EditUsers({navigation}) { 
    return (
        <View style={styles.container}>
            <Text>This is the Edit Users Page</Text>
            <Button onPress={() => {navigation.navigate('Edit User')}} >
                    <Text>Edit User (This should come after a choice)</Text>
            </Button>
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