import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import Header from '../components/Header';

export default function EnterFinalWeight(props) { 
    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Enter Final Weight!" type="md-menu"/>
            <View style={styles.container}>
                <Text>This is the Enter Final Weight Page</Text>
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