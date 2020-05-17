import React, { useState } from 'react';
import { Form, Label, Button, Text } from 'native-base';
import { View, Alert } from 'react-native';
import { styles } from '../style/EditGridsStyle';
import { Dropdown } from 'react-native-material-dropdown';
import Header from '../components/Header';

export default function EditGrids(props) {

    const [grid, setGrid] = useState("");
    const createAlert = () =>
    Alert.alert(
        "No Grid Selected",
        "Please select a grid in order to edit one!",
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

    /* TODO: calculate array values using queries to 
     * complete functionality */
    let gridsData = [{
        value: 'Grid #1',
        }, {
        value: 'Grid #2',
        }, {
        value: 'Grid #3',
        }];

    const onConfirm = () => {
        // TODO: set props/values that can be used for Edit Grids page
        // HELPFUL: look at editGrid.tsx for an idea of what values are needed
        // If grid not selected, produce some sort of error (look at selected index)
        if (grid === "") {
            createAlert();
            return;
        }
        props.navigation.navigate('Edit Grid', {gridName: grid});
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Edit Grids" type="md-arrow-round-back"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Select a Grid</Label>
                    <Dropdown style={styles.label} overlayStyle={styles.overlay} labelTextStyle={styles.label} itemTextStyle={styles.label} label='Grid Selection' data={gridsData} onChangeText={(value) => setGrid(value)} />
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