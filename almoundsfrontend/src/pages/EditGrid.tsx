import React, { useState } from 'react';
import { Form, Label, Button, Text, Item, Input } from 'native-base';
import { View, Alert, Modal } from 'react-native';
import { styles } from '../style/EditGridStyle';
import Header from '../components/Header';
import api from '../conf'


export default function EditGrid(props) { 

    const [ gridName, setGridName ] = useState(props.route.params.gridName);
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
    const [deleteModal, setDeleteModal] = useState(false);
    const [deleteButton, setDeleteButton] = useState(false);
    const [confirmButton, setConfirmButton] = useState(false);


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
        createAlert("Grid is updating", "Please Wait")
        setConfirmButton(true);
        let locationUpdate = 0;
        let apiBaseUrl: string = '/api/grids/editgriddimensions';
        let payload : object = {
            "cells": (rows * columns),
            "columns": columns,
            "rows": rows,
            "location": grid.location
        };
        await api.put(apiBaseUrl, payload) 
            .then( function(response) {
                console.log("Updated Grid")
            })
            .catch(function(error) {
                console.log("Grid is not updated");
            })
        
        if (location !== grid.location) {
            let apiGridLoc: string = '/api/grids/editgridlocation';
            let locPayload : object = {
                "location": location,
                "id": grid.id
            };
            await api.put(apiGridLoc, locPayload) 
            .then( function(response) {
                console.log("Updated Grid")
            })
            .catch(function(error) {
                console.log("Grid is not updated");
                locationUpdate = 1;
                setLocation(grid.location);
            })
        }
        if (locationUpdate === 0) {
            if (grid.rows < rows) {
                for (var i = grid.rows + 1; i <= rows; i++) {
                    for (var j = 1; j <= columns ; j++) {
                        let cellBaseURL: string = '/api/grid_cells/addgridcell';
                        let cellPayload : object = {
                            "grid": grid.id,
                            "col": j,
                            "row": i,
                        };
                        await api.post(cellBaseURL, cellPayload)
                        .then(function() {
                            console.log("creation of grid cell");
                        })
                        .catch(function () {
                            console.log("Grid cell is already created")
                        });
                    }
                }
            } 
            if (grid.columns < columns) {
                for (var i = grid.columns + 1; i <= columns; i++) {
                    for (var j = 1; j <= rows; j++) {
                        let cellBaseURL: string = '/api/grid_cells/addgridcell';
                        let cellPayload : object = {
                            "grid": grid.id,
                            "col": i,
                            "row": j,
                        };
                        await api.post(cellBaseURL, cellPayload)
                        .then(function() {
                            console.log("creation of grid cell");
                        })
                        .catch(function () {
                            console.log("Grid cell is already created")
                        });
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
                    setGridName(response.data.grid.location)
                }
            )
            setModal(false);
            setConfirmButton(false);
        } else {
            createAlert("Invalid Location", "A grid with that name has already been created");
            setConfirmButton(false);
        }
    }

    const onDelete = async () => {
        createAlert("Grid is being deleted", "Please Wait")
        setDeleteButton(true);
        let apiBaseUrl: string = '/api/grids/deletegrid'    
        let payload : object = {
            "location": grid.location
        };
        await api.put(apiBaseUrl, payload)
            .then( async function(response) {
                let apiDeleteUrl: string = '/api/grid_cells/deleteallcellsofgrid'
                let deletePayload : object = {
                    "grid": grid.id
                };
                await api.put(apiDeleteUrl, deletePayload)
                .then(function() {
                    console.log("deleted grid cells");
                })
                .catch(function() {
                    console.log("didn't delete cells");
                })
                console.log("Grid is deleted");
            })
            .catch(function(error) {
                console.log("Grid is not deleted");
            })
        setDeleteButton(false);
        props.navigation.navigate("Edit Grids")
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
                    <Text></Text>
                    <View style={styles.buttonRow}>
                        <Button style={styles.buttonCont} onPress={() => setDeleteModal(true)} >
                            <Text style={styles.button}>Delete Grid</Text>
                        </Button>
                    </View>
                </Form>
                <Modal visible={modal}>
                    <View style={styles.container}>
                        <Text style={styles.label1}>Are you sure that you want to update the {grid ? grid.location : "No Grid"} {}
                            Grid to have the location {location} with {rows} rows and {columns} columns? </Text>
                        <Button style={styles.buttonContModal} disabled={confirmButton} onPress={() => onSubmit()} >
                            <Text style={styles.buttonModal}>Update {location}</Text>
                        </Button>
                        <Text></Text>
                        <Button style={styles.buttonContModal} disabled={confirmButton} onPress={() => setModal(false)} >
                            <Text style={styles.buttonModal}>Oops, that was a mistake!</Text>
                        </Button>
                    </View>
                </Modal>
                <Modal visible={deleteModal}>
                    <View style={styles.container}>
                        <Text style={styles.label1}>Are you sure that you want to delete {grid ? grid.location : "No Grid"} Grid? {}
                            If you want to later re-add this grid go to add grid page and attempt to add this grid again.</Text>
                        <Button style={styles.buttonContModal} disabled={deleteButton} onPress={() => onDelete()} >
                            <Text style={styles.buttonModal}>Delete {grid ? grid.location : "No Grid"}</Text>
                        </Button>
                        <Text></Text>
                        <Button style={styles.buttonContModal} disabled={deleteButton} onPress={() => setDeleteModal(false)} >
                            <Text style={styles.buttonModal}>Oops, that was a mistake!</Text>
                        </Button>
                    </View>
                </Modal>
            </View>
        </View>
    );
};