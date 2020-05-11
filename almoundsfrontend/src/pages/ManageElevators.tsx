import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import { Button } from 'native-base';
import Header from '../components/Header';

export default function ManageElevators(props) { 
    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Manage Elevators!" type="md-menu"/>
            <View style={styles.container}>
                <Text>This is the Manage Elevators Page</Text>
                <Button onPress={() => {props.navigation.navigate('Add Elevator')}} >
                    <Text>Add Elevator</Text>
                </Button>
                <Button onPress={() => {props.navigation.navigate('Edit Elevators')}} >
                    <Text>Edit Elevators</Text>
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