import React, { useState } from 'react';
import { Form, Label, Button, Text, Item, Input } from 'native-base';
import { View } from 'react-native';
import { styles } from '../style/EditGridStyle';
import Header from '../components/Header';

export default function EditGrid(props) { 

    // TODO: set value using props passed in
    let gridName = "gridName";

    // TODO: set fields to whatever passed in using props from Edit GridSSS
    const [location, setLocation] = useState("Previous Location");
    const [rows, setRows] = useState("Previous Rows");
    const [columns, setColumns] = useState("Previous Columns");

    const onUpdate = () => {
        // TODO: finish for complete functionality
        // TODO: set props/values that can be used for Edit Grids page
        props.navigation.navigate('Manage Grids');
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Edit Grid" type="md-arrow-round-back"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Edit Grid {gridName}</Label>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Grid Location:</Label>
                        <Input placeholder={location} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLocation(text)} />
                    </Item>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Number of Rows:</Label>
                        <Input placeholder={rows} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setRows(text)} />
                    </Item>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Number of Columns:</Label>
                        <Input placeholder={columns} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setColumns(text)} />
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