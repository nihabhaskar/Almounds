import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import { Button } from 'native-base';

export default function ManageElevators({navigation}) { 
    return (
        <View style={styles.container}>
            <Text>This is the Manage Elevators Page</Text>
            <Button onPress={() => {navigation.navigate('Add Elevator')}} >
                <Text>Add Elevator</Text>
            </Button>
            <Button onPress={() => {navigation.navigate('Edit Elevators')}} >
                <Text>Edit Elevators</Text>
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