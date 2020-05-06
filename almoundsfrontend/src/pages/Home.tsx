import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import { Button } from 'native-base';

export default function Home(props) { 
    return (
        <View style={styles.container}>
            <Text>This is the Home Page</Text>
            <Button onPress={() => {props.navigation.navigate('Load Info')}} >
                <Text>Info about my cell</Text>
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