import React, { useState } from 'react';
import { Form, Label, Button, Text, Item, Input } from 'native-base';
import { View, Alert } from 'react-native';
import { styles } from '../style/EditGridStyle';
import Header from '../components/Header';

export default function EditGrid(props) { 

    // TODO: set value using props passed in
    const { gridName } = props.route.params;

    const createAlert = () =>
    Alert.alert(
        "No change made",
        "There's nothing to update because you haven't made any changes!",
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

    // TODO: set fields to whatever passed in using props from Edit GridSSS
    const [location, setLocation] = useState("Previous Location");
    const [rows, setRows] = useState("Previous Rows");
    const [columns, setColumns] = useState("Previous Columns");
    const initialLocation = "Previous Location";
    const initialRows = "Previous Rows";
    const initialColumns = "Previous Columns";

    const onUpdate = () => {
        // TODO: finish for complete functionality
        // TODO: set props/values that can be used for Edit Grids page
        if (location === initialLocation && rows === initialRows && columns === initialColumns) {
            createAlert();
            return;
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
                        <Input style={styles.text} placeholder={location} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLocation(text)} />
                    </Item>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Number of Rows:</Label>
                        <Input style={styles.text} placeholder={rows} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setRows(text)} />
                    </Item>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Number of Columns:</Label>
                        <Input style={styles.text} placeholder={columns} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setColumns(text)} />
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