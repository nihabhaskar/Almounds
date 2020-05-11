import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import { Button } from 'native-base';
import Header from '../components/Header';

export default function ManageGrids(props) {
    return(
        <View style={{flex: 1}}>
            <Header {...props} name="Manage Grids!" type="md-menu"/>
            <View style={styles.container}>
                <Text>This is the Manage Grids Page</Text>
                <Button onPress={() => {props.navigation.navigate('Add Grid')}} >
                    <Text>Add Grid</Text>
                </Button>
                <Button onPress={() => {props.navigation.navigate('Edit Grids')}} >
                    <Text>Edit Grids</Text>
                </Button>
            </View> 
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