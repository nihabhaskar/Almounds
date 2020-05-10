import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import { Button } from 'native-base';
import Header from '../components/Header';

export default function EditGrids(props) { 
    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Edit Grids!" type="md-arrow-round-back"/>
            <View style={styles.container}>
                <Text>This is the Edit Grids Page</Text>
                <Button onPress={() => {props.navigation.navigate('Edit Grid')}} >
                        <Text>Edit Grid (This should come after a choice)</Text>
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