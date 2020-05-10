import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import Header from '../components/Header';

export default function EditElevator(props) { 
    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Edit Elevator!" type="md-arrow-round-back"/>
            <View style={styles.container}>
                <Text>This is the Edit Elevator Page</Text>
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