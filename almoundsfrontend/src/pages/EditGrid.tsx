import React, { useState } from 'react';
import { Form, Label, Button, Text, Item, Input } from 'native-base';
import { StyleSheet, View } from 'react-native';
import { styles } from '../style/EditGridStyle';

export default function EditGrid(props) { 

    // TODO: set value using props passed in
    let gridName = "gridName";

    // TODO: set fields to whatever passed in using props from Edit GridSSS
    const [location, setLocation] = useState("Previous Location");
    const [rows, setRows] = useState("Previous Rows");
    const [columns, setColumns] = useState("Previous Columns");

    const onUpdate = (event) => {
        // TODO: finish for complete functionality
        // TODO: set props/values that can be used for Edit Grids page
        props.navigation.navigate('Manage Grids');
    }

    return (
        <View style={styles.container}>
            <Form style={styles.form}>
                <Label style={styles.titleLabel}>Edit Grid {gridName}</Label>
                <Text></Text>
                <View style={styles.RowInput}>
                    <Item FloatingLabel style={styles.label}>
                        <Label>Grid Location:</Label>
                        <Input placeholder={location} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLocation(text)} />
                    </Item>
                </View>
                <View style={styles.RowInput}>
                    <Item FloatingLabel style={styles.label}>
                        <Label>Number of Rows:</Label>
                        <Input placeholder={rows} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setRows(text)} />
                    </Item>
                </View>
                <View style={styles.RowInput}>
                    <Item FloatingLabel style={styles.label}>
                        <Label>Number of Columns:</Label>
                        <Input placeholder={columns} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setColumns(text)} />
                    </Item>
                </View>
                <View style={styles.buttonRow}>
                    <Button style={styles.buttonCont} onPress={(event) => onUpdate(event)} >
                        <Text style={styles.button}>Update</Text>
                    </Button>
                </View>
            </Form>
        </View>
    );
};