import React from 'react';
import { Form, Label, Button } from 'native-base';
import { StyleSheet, View, Text, Picker } from 'react-native';
import { styles } from '../style/ManageGridsStyle';

export default function ManageGrids(props) {

    const onEdit = (event) => {
        props.navigation.navigate('Edit Grids');
    }

    const onAdd = (event) => {
        props.navigation.navigate('Add Grid');
    }

    return (
        <View style={styles.container}>
            <Form style={styles.form}>
                <Label style={styles.titleLabel}>Manage Grids</Label>
                <View style={styles.buttonRow}>
                    <Button style={styles.buttonCont} onPress={(event) => onAdd(event)} >
                        <Text style={styles.button}>Add Grid</Text>
                    </Button>
                    <Text></Text>
                    <Button style={styles.buttonCont} onPress={(event) => onEdit(event)} >
                        <Text style={styles.button}>Edit Grids</Text>
                    </Button>
                </View>
            </Form>
        </View>
    );
}