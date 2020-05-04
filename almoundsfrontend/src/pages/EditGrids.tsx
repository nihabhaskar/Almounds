import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import { Button } from 'native-base';

export default function EditGrids({navigation}) { 
    return (
        <View style={styles.container}>
            <Text>This is the Edit Grids Page</Text>
            <Button onPress={() => {navigation.navigate('Edit Grid')}} >
                    <Text>Edit Grid (This should come after a choice)</Text>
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