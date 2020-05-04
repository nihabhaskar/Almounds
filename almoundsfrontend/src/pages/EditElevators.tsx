import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import { Button } from 'native-base';

export default function EditElevators({navigation}) { 
    return (
        <View style={styles.container}>
            <Text>This is the Edit Elevators Page</Text>
            <Button onPress={() => {navigation.navigate('Edit Elevator')}} >
                    <Text>Edit Elevator (This should come after a choice)</Text>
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