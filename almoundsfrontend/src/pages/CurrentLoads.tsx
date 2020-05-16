import React from 'react';
import {StyleSheet, View, Text} from 'react-native';
import { Button } from 'native-base';
import Header from '../components/Header';
import { Table, TableWrapper, Row, Rows, Col, Cols, Cell } from 'react-native-table-component';


export default function CurrentLoads(props) { 
    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Current Loads" type="md-menu"/>
            <View style={styles.container}>
                <Text>This is the Current Loads Page</Text>
                <Button onPress={() => {props.navigation.navigate('Enter Final Weight')}} >
                    <Text>Add Grid</Text>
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


