import React, { useState } from 'react';
import { Form, Label, Button, Text, Item, Input } from 'native-base';
import { View } from 'react-native';
import { styles } from '../style/EditElevatorStyle';
import Header from '../components/Header';

export default function EditElevator(props) { 

    // TODO: set value using props passed in
    let elevator = "elevatorName";

    // TODO: set fields to whatever passed in using props from Edit ElevatorSS
    const [name, setName] = useState("Eleanor");
    const [row, setRow] = useState("5");
    const [column, setColumn] = useState("10");

    const onUpdate = () => {
        // TODO: finish for complete functionality
        props.navigation.navigate('Manage Elevators');
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Edit Elevator" type="md-arrow-round-back"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Edit Elevator {elevator}</Label>
                    <Item style={styles.label}>
                        <Label>Name:</Label>
                        <Input placeholder={name} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setName(text)} />
                    </Item>
                    <Item style={styles.label}>
                        <Label>Set Row:</Label>
                        <Input placeholder={row} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setRow(text)} />
                    </Item>
                    <Item style={styles.label}>
                        <Label>Set Column:</Label>
                        <Input placeholder={column} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setColumn(text)} />
                    </Item>
                    <View style={styles.buttonRow}>
                        <Button style={styles.buttonCont} onPress={() => onUpdate()} >
                            <Text style={styles.button}>Update</Text>
                        </Button>
                    </View>
                </Form>
            </View>
        </View>
    );
};