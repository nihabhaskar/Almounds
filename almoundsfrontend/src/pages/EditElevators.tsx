import React, { useState } from 'react';
import { Form, Label, Button, Text } from 'native-base';
import { StyleSheet, View } from 'react-native';
import { styles } from '../style/EditElevatorsStyle';
import { Dropdown } from 'react-native-material-dropdown';
import Header from '../components/Header';

export default function EditElevators(props) {

    const [elevator, setElevator] = useState("");

    /* TODO: calculate array values using queries to 
     * complete functionality */
    let elevatorsData = [{
        value: 'Elie',
        }, {
        value: 'Eleanor',
        }, {
        value: 'Eliana',
        }];

    const onConfirm = () => {
        // TODO: set props/values that can be used for Edit Elevator page
        // HELPFUL: look at editElevator.tsx for an idea of what values are needed
        props.navigation.navigate('Edit Elevator');
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Edit Elevators" type="md-arrow-round-back"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Select an Elevator</Label>
                    <Dropdown style={styles.label} label='Elevators Selection' data={elevatorsData} onChangeText={(value) => setElevator(value)} />
                    <View style={styles.buttonRow}>
                        <Button style={styles.buttonCont} onPress={() => onConfirm()} >
                            <Text style={styles.button}>Confirm</Text>
                        </Button>
                    </View>
                </Form>
            </View>
        </View>
    );
}