import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import { Button } from 'native-base';
import Header from '../components/Header';

export default function EditElevators(props) { 
    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Edit Elevators!" type="md-arrow-round-back"/>
            <View style={styles.container}>
                <Text>This is the Edit Elevators Page</Text>
                <Button onPress={() => {props.navigation.navigate('Edit Elevator')}} >
                        <Text>Edit Elevator (This should come after a choice)</Text>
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