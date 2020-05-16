import React from 'react';
import { Form, Label, Button } from 'native-base';
import { StyleSheet, View, Text } from 'react-native';
import Header from '../components/Header';
import {styles} from '../style/ManageElevatorsStyle'

export default function ManageElevators(props) {

    const onEdit = () => {
        props.navigation.navigate('Edit Elevators');
    }

    const onAdd = () => {
        props.navigation.navigate('Add Elevator');
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Manage Elevators" type="md-menu"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Manage Elevators</Label>
                    <View style={styles.buttonRow}>
                        <Button style={styles.buttonCont} onPress={() => onAdd()} >
                            <Text style={styles.button}>Add Elevator</Text>
                        </Button>
                        <Button style={styles.buttonCont} onPress={() => onEdit()} >
                            <Text style={styles.button}>Edit Elevators</Text>
                        </Button>
                    </View>
                </Form>
            </View>
        </View>
    );
}