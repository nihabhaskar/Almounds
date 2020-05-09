import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import { Button } from 'native-base';

export default function ManageGrids({navigation}) {
    return(
        <View style={styles.container}>
            <Text>This is the Manage Grids Page</Text>
            <Button onPress={() => {navigation.navigate('Add Grid')}} >
                <Text>Add Grid</Text>
            </Button>
            <Button onPress={() => {navigation.navigate('Edit Grids')}} >
                <Text>Edit Grids</Text>
            </Button>
        </View> 
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    }
});