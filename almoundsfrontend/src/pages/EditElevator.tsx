import React, { useState } from 'react';
import { Form, Label, Button, Text, Item, Input } from 'native-base';
import { View, Alert } from 'react-native';
import { styles } from '../style/EditElevatorStyle';
import Header from '../components/Header';

export default function EditElevator(props) { 

    const { elevatorName } = props.route.params;

    const createAlert = (title:string, body:string) =>
    Alert.alert(
        title,
        body,
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

    // TODO: set fields to whatever passed in using props from Edit ElevatorSS
    const [name, setName] = useState("");
    const [textRows, setTextRows] = useState("");
    const [textColumns, setTextColumns] = useState("");
    const [rows, setRows] = useState(0);
    const [columns, setColumns] = useState(0);
    const initialName = "Previous Name";
    const initialRows = "Previous Rows";
    const initialColumns = "Previous Columns";


    const onUpdate = () => {
        // TODO: finish for complete functionality
        if ((name === initialName || name === '') && 
        (textRows === initialRows || textRows == '') && 
        (textColumns === initialColumns || textColumns == '')) {
        createAlert("No change made", "There's nothing to update because you haven't made any changes!");
        return;
        }
        if (textRows != '') {
            if (isNaN(parseInt(textRows, 10))){
                createAlert("Rows is not a number", "Your number of rows must be a number!");
                return;
            } else {
                setRows(parseInt(textRows, 10));
            }
        }
        if (textColumns != '') {
            if (isNaN(parseInt(textColumns, 10))){
                createAlert("Columns is not a number", "Your number of columns must be a number!");
                return;
            } else {
                setColumns(parseInt(textColumns, 10));
            }
        }
        props.navigation.navigate('Manage Elevators');
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Edit Elevator" type="md-arrow-round-back"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Edit {elevatorName} Elevator</Label>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Name:</Label>
                        <Input style={styles.text} placeholder={initialName} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setName(text)} />
                    </Item>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Row:</Label>
                        <Input style={styles.text} placeholder={initialRows} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTextRows(text)} />
                    </Item>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Column:</Label>
                        <Input style={styles.text} placeholder={initialColumns} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTextColumns(text)} />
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