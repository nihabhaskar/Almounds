import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import { Button } from 'native-base';

export default function EditPriorLoads({navigation}) { 
    return (
        <View style={styles.container}>
            <Text>This is the Edit Prior Loads Page</Text>
            <Button onPress={() => {navigation.navigate('Edit Load')}} >
                <Text>Edit Load (this should come after a choice)</Text>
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