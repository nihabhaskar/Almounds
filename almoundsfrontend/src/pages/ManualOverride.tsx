import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import Header from '../components/Header';

export default function ManualOverride(props) { 
    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Manual Override!" type="md-menu"/>
            <View style={styles.container}>
                <Text>This is the Manual Override Page</Text>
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