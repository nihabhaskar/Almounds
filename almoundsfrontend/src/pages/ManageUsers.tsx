import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import { Button } from 'native-base';

export default function ManageUsers({navigation}) { 
    return (
        <View style={styles.container}>
            <Text>This is the Manage Users Page</Text>
            <Button onPress={() => {navigation.navigate('Add User')}} >
                <Text>Add User</Text>
            </Button>
            <Button onPress={() => {navigation.navigate('Edit Users')}} >
                <Text>Edit Users</Text>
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