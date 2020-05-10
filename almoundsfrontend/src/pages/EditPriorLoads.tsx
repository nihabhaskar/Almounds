import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import { Button } from 'native-base';
import Header from '../components/Header';

export default function EditPriorLoads(props) { 
    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Edit Prior Loads!" type="md-menu"/>
            <View style={styles.container}>
                <Text>This is the Edit Prior Loads Page</Text>
                <Button onPress={() => {props.navigation.navigate('Edit Load')}} >
                    <Text>Edit Load (this should come after a choice)</Text>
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