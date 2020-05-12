import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import Header from '../components/Header';

export default function LoadInfo(props) { 
    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Load Info!" type="md-arrow-round-back"/>
            <View style={styles.container}>
                <Text>This is the Load Info Page</Text>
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