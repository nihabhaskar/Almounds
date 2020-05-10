import React, { useState }from 'react';
import { Form, Label, Button, Text } from 'native-base';
import { StyleSheet, View } from 'react-native';
import { styles } from '../style/EditGridsStyle';
import { Dropdown } from 'react-native-material-dropdown'

export default function ManageGrids(props) {

    const [grid, setGrid] = useState("");

    /* TODO: calculate array values using queries to 
     * complete functionality */
    let gridsData = [{
        value: 'Grid #1',
        }, {
        value: 'Grid #2',
        }, {
        value: 'Grid #3',
        }];

    const onConfirm = (event) => {
        // TODO: set props/values that can be used for Edit Grids page
        // HELPFUL: look at editGrid.tsx for an idea of what values are needed
        props.navigation.navigate('Edit Grid');
    }

    return (
        <View style={styles.container}>
            <Form style={styles.form}>
                <Label style={styles.titleLabel}>Select a Grid</Label>
                <Dropdown style={styles.label} label='Grid Selection' data={gridsData} onChangeText={(value) => setGrid(value)} />
                <View style={styles.buttonRow}>
                    <Button style={styles.buttonCont} onPress={(event) => onConfirm(event)} >
                        <Text style={styles.button}>Confirm</Text>
                    </Button>
                </View>
            </Form>
        </View>
    );
}