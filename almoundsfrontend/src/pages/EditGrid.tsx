import React, { useState } from 'react';
import { Form, Label, Button, Text, Item, Input } from 'native-base';
import { View, Alert, Modal } from 'react-native';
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
    const [modal, setModal] = useState(false);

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

    const onUpdate = async () => {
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
        setModal(true);
    }

    const editCells = () => {
        props.navigation.navigate('Edit Grid Cells', {currentGrid: grid, screenFrom: "editgrid"});
    }

    const onSubmit = async() => {
        let apiBaseUrl: string = '/api/grids/editgriddimensions';
        let payload : object = {
            "cells": (rows * columns),
            "columns": columns,
            "rows": rows,
            "location": grid.location
        };
        createAlert("Updating", "Please wait for the grid to update")
        await api.put(apiBaseUrl, payload) 
            .then( function(response) {
                console.log("Update Grid")
            })
            .catch(function(error) {
                console.log("Grid is not updated");
            })
        
        if (grid.rows < rows) {
            for (var i = grid.rows; i < rows; i++) {
                for (var j = 0; j < columns ; j++) {
                    let cellBaseURL: string = '/api/grid_cells/addgridcell';
                    let cellPayload : object = {
                        "grid": grid.id,
                        "col": j,
                        "row": i,
                    };
                    await api.post(cellBaseURL, cellPayload)
                    .then(function() {
                        console.log(i);
                        console.log(j);
                    })
                    .catch(function () {
                        console.log("error on creation of grid cell")
                    });
                }
            }
        } else {
            if (grid.columns < columns) {
                for (var i = grid.columns; i < columns; i++) {
                    for (var j = 0; j < rows; j++) {
                        let cellBaseURL: string = '/api/grid_cells/addgridcell';
                        let cellPayload : object = {
                            "grid": grid.id,
                            "col": i,
                            "row": j,
                        };
                        await api.post(cellBaseURL, cellPayload)
                        .then(function() {
                            console.log(i);
                            console.log(j);
                        })
                        .catch(function () {
                            console.log("error on creation of grid cell")
                        });
                    }
                }
            }
        }
        let apiGridUrl: string = '/api/grids/getgrid';
        await api.get(apiGridUrl, {
            params: {
                location: location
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
        setModal(false);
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
                <Modal visible={modal}>
                    <View style={styles.container}>
                        <Text style={styles.label1}>Are you sure that you want to create the {location} Grid with {rows} rows and {columns} columns? </Text>
                        <Button style={styles.buttonContModal} onPress={() => onSubmit()} >
                            <Text style={styles.buttonModal}>Update {location}</Text>
                        </Button>
                        <Text></Text>
                        <Button style={styles.buttonContModal} onPress={() => setModal(false)} >
                            <Text style={styles.buttonModal}>Oops, that was a mistake!</Text>
                        </Button>
                    </View>
                </Modal>
            </View>
        </View>
    );
};