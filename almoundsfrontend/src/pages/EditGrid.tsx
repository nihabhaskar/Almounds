import React, { useState } from 'react';
import { Form, Label, Button, Text, Item, Input } from 'native-base';
import { View, Alert } from 'react-native';
import { styles } from '../style/EditGridStyle';
import Header from '../components/Header';

export default function EditGrid(props) { 

    // TODO: set value using props passed in
    const { gridName } = props.route.params;

    const createAlert = (title:string, body:string) =>
    Alert.alert(
        title,
        body,
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

    // TODO: set fields to whatever passed in using props from Edit GridSSS
    const [location, setLocation] = useState("");
    const [textRows, setTextRows] = useState("");
    const [textCols, setTextCols] = useState("");
    const [rows, setRows] = useState(9);
    const [columns, setColumns] = useState(9);
    const initialLocation = "Previous Location";
    const initialRows = "Previous Rows";
    const initialColumns = "Previous Columns";

    const onUpdate = () => {
        // TODO: finish for complete functionality
        // TODO: set props/values that can be used for Edit Grids page
        if ((location === initialLocation || location === '') && 
            (textRows === initialRows || textRows == '') && 
            (textCols === initialColumns || textCols == '')) {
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
        if (textCols != '') {
            if (isNaN(parseInt(textCols, 10))){
                createAlert("Columns is not a number", "Your number of columns must be a number!");
                return;
            } else {
                setColumns(parseInt(textCols, 10));
            }
        }
        props.navigation.navigate('Manage Grids');
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Edit Grid" type="md-arrow-round-back"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Edit {gridName} Grid</Label>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Grid Location:</Label>
                        <Input style={styles.text} placeholder={initialLocation} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLocation(text)} />
                    </Item>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Number of Rows:</Label>
                        <Input style={styles.text} placeholder={initialRows} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTextRows(text)} />
                    </Item>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Number of Columns:</Label>
                        <Input style={styles.text} placeholder={initialColumns} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTextCols(text)} />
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