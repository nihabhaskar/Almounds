import React, { useState } from 'react';
import { Form, Label, Button, Text } from 'native-base';
import { View, Alert } from 'react-native';
import { styles } from '../style/EditGridsStyle';
import { Dropdown } from 'react-native-material-dropdown';
import Header from '../components/Header';
import api from '../conf'
import { useFocusEffect } from '@react-navigation/native';

export default function EditGrids(props) {

    const [grid, setGrid] = useState("");
    const [allGrids, setAllGrids] = useState([])

    useFocusEffect(
        React.useCallback(() => {
        let newgrids = []
        let apiBaseUrl: string = '/api/grids/getallactivegrids';
        api.get(apiBaseUrl)
        .then(
            function(response) {
                for (var i = 0; i < response.data.grids.length; i++) {
                    newgrids.push({value: response.data.grids[i].location, rows: response.data.grids[i].rows, cols: response.data.grids[i].columns, id: response.data.grids[i].id})
                }
                setAllGrids(newgrids.sort((a,b) => a.value.toString().toLowerCase().toString().localeCompare(b.value.toLowerCase().toString())))
                setGrid("");
            }
        ).catch(
            function(error) {
                setAllGrids([]);
                setGrid("");
            }
        )
    }, []))

    const createAlert = () =>
    Alert.alert(
        "No Grid Selected",
        "Please select a grid in order to edit one!",
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

    const onConfirm = () => {
        if (grid === "") {
            createAlert();
            return;
        }
        props.navigation.navigate('Edit Grid', {gridName: grid})
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Edit Grids" type="md-arrow-round-back"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Select a Grid</Label>
                    <Dropdown style={styles.label} overlayStyle={styles.overlay} labelTextStyle={styles.label} itemTextStyle={styles.label} value={grid} label='Grid Selection' data={allGrids} onChangeText={(value) => setGrid(value)} />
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