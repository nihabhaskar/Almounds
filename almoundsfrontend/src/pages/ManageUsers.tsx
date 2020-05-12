import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import { Button } from 'native-base';
import Header from '../components/Header';

export default function ManageUsers(props) { 
    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Manage Users!" type="md-menu"/>
            <View style={styles.container}>
                <Text>This is the Manage Users Page</Text>
                <Button onPress={() => {props.navigation.navigate('Add User')}} >
                    <Text>Add User</Text>
                </Button>
                <Button onPress={() => {props.navigation.navigate('Edit Users')}} >
                    <Text>Edit Users</Text>
                </Button>
            </View> 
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