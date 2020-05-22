import React, { useState } from 'react';
import { Form, Label, Button, Text, Item, Input } from 'native-base';
import { View, Alert } from 'react-native';
import { styles } from '../style/EditGridStyle';
import Header from '../components/Header';
import api from '../conf'


export default function EditGrid(props) { 

    // TODO: set value using props passed in
    const { gridName } = props.route.params;

    const [originalLocationValue, setOriginalLocationValue] = useState("");
    const [originalRowsValue, setOriginalRowsValue] = useState("");
    const [originalColsValue, setOriginalColsValue] = useState("");
    const [grid, setGrid] = useState(null);
    const [location, setLocation] = useState("");
    const [textRows, setTextRows] = useState("");
    const [textCols, setTextCols] = useState("");
    const [rows, setRows] = useState(0);
    const [columns, setColumns] = useState(0);

    React.useEffect(function () {
        let apiBaseUrl: string = '/api/grids/getgrid';
        api.get(apiBaseUrl, {
            params: {
                location: gridName
            }
        })
        .then(
            function(response) {
                setOriginalLocationValue(response.data.grid.location);
                setOriginalRowsValue(response.data.grid.rows.toString());
                setOriginalColsValue(response.data.grid.columns.toString());
                setLocation(response.data.grid.location);
                setTextRows(response.data.grid.rows.toString());
                setTextCols(response.data.grid.columns.toString());
                setRows(response.data.grid.rows);
                setColumns(response.data.grid.columns);
                setGrid(response.data.grid);
            }
        )
    }, [])

    const createAlert = (title:string, body:string) =>
    Alert.alert(
        title,
        body,
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

    const onUpdate = () => {
        if ((location === '' || originalLocationValue === location) && 
            (textRows == '' || originalRowsValue === textRows) && 
            (textCols == '' || originalColsValue === textCols)) {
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

    const editCells = () => {
        props.navigation.navigate('Edit Grid Cells', {currentGrid: grid, screenFrom: "editgrid"});
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Edit Grid" type="md-arrow-round-back"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Edit {gridName} Grid</Label>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Grid Location:</Label>
                        <Input style={styles.text} value={ grid ? location : "Empty" } returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLocation(text)} />
                    </Item>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Number of Rows:</Label>
                        <Input style={styles.text} value={ grid ? textRows : "Empty"} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTextRows(text)} />
                    </Item>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Number of Columns:</Label>
                        <Input style={styles.text} value={ grid ? textCols : "Empty"} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTextCols(text)} />
                    </Item>
                    <View style={styles.buttonRow}>
                        <Button style={styles.buttonCont} onPress={() => onUpdate()} >
                            <Text style={styles.button}>Update</Text>
                        </Button>
                    </View>
                    <Text></Text>
                    <View style={styles.buttonRow}>
                        <Button style={styles.buttonCont} onPress={() => editCells()} >
                            <Text style={styles.button}>Edit Grid Cells</Text>
                        </Button>
                    </View>
                </Form>
            </View>
        </View>
    );
};