import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import Header from '../components/Header';

export default function EditUser(props) { 
    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Edit User" type="md-arrow-round-back"/>
            <View style={styles.container}>
                <Text>{props.route.params.userToEdit.first_name}</Text>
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