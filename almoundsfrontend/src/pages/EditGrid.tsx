import React, { useState } from 'react';
import { Form, Label, Button, Text, Item, Input } from 'native-base';
import { View, Alert, Modal, StyleSheet, Dimensions } from 'react-native';
import Header from '../components/Header';
import { TextInput, DefaultTheme, HelperText } from 'react-native-paper';
import api from '../conf';

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    alignSelf: 'flex-end',
    justifyContent: 'center',
    width: "100%",
    backgroundColor: "#FFFFFF",
    flex: 1,
    },
    helper: {
        alignSelf: 'flex-end',
        justifyContent: 'center',
        width: "100%",
        backgroundColor: "#FFFFFF",
        flex: 1,
    },
  field: {
    fontFamily: "Quicksand-Bold",
  },
  form: {
    backgroundColor: "#fff",
    width: "90%",
    alignSelf: 'center',
    position: 'absolute',
    bottom: "25%",
  },
  button: {
    fontSize: 0.05 * width,
    fontFamily: "Quicksand-Medium",
    alignItems: 'center',
    textAlign: 'center',
    color: "#fff",
  },
  buttonCont: {
    top: "70%",
    width: "100%",
    backgroundColor: "#A8A8A8",
    flexDirection: "row",
    justifyContent: "center",
    borderRadius: .011 * height,
  },
  buttonRow: {
    top:"10%",
    flexDirection: 'row',
    width: "100%",
    alignSelf: 'center',
  },
  label: {
    alignSelf: 'flex-end',
    width: "100%",
  },
  text: {
    fontFamily: 'Quicksand-Medium',
  },
  titleLabel: {
    alignSelf: 'center',
    fontSize: 0.13 * width,
    fontFamily: "Quicksand-Bold",
    textAlign: 'center',
    bottom: "5%",
  },
  label1: {
    alignSelf: 'center',
    width: "75%",
    textAlign: "center",
    fontSize: 0.06 * width,
    fontFamily: "Quicksand-Medium",
  },
  buttonContModal: {
    top: "10%",
    width: "80%",
    backgroundColor: "#A8A8A8",
    flexDirection: "row",
    alignSelf: 'center',
    justifyContent: "center",
    borderRadius: .011 * height,
  },
  buttonModal: {
    fontSize: 0.05 * width,
    fontFamily: "Quicksand-Medium",
    fontWeight: "500",
    alignItems: 'center',
    textAlign: 'center',
    color: "#fff",
    width: "90%",
  },
});

const theme = {
    ...DefaultTheme,
    colors: { 
        primary: 'black' 
    },
    roundness: 0.02 * height,
    fonts: { 
        regular: { 
            fontFamily: 'Quicksand-Medium' 
        }
    }
}


export default function EditGrid(props) { 
    const [gridName, setGridName] = useState(props.route.params.gridName);
    const [originalLocationValue, setOriginalLocationValue] = useState("");
    const [originalRowsValue, setOriginalRowsValue] = useState("");
    const [originalColsValue, setOriginalColsValue] = useState("");
    const [grid, setGrid] = useState(null);
    const [location, setLocation] = useState("");
    const [rows, setRows] = useState("");
    const [cols, setCols] = useState("");


    const [modal, setModal] = useState(false);
    const [deleteModal, setDeleteModal] = useState(false);
    const [deleteButton, setDeleteButton] = useState(false);
    const [confirmButton, setConfirmButton] = useState(false);

    const [missingRows, setMissingRows] = useState(false);
    const [missingCols, setMissingCols] = useState(false);
    const [missingName, setMissingName] = useState(false);
    const [errorRows, setErrorRows] = useState(false);
    const [errorCols, setErrorCols] = useState(false);
    const [rowString, setRowString] = useState("");
    const [colString, setColString] = useState("");
    const [nameString, setNameString] = useState("");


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
                setRows(response.data.grid.rows.toString());
                setCols(response.data.grid.columns.toString());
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

   

    const editCells = () => {
        props.navigation.navigate('Edit Grid Cells', {currentGrid: grid, screenFrom: "editgrid"});
    }

    const onSubmit = async() => {
        createAlert("Grid is updating", "Please Wait")
        setConfirmButton(true);
        let locationUpdate = 0;
        let apiBaseUrl: string = '/api/grids/editgriddimensions';
        let payload : object = {
            "cells": (parseInt(rows, 10) * parseInt(cols, 10)),
            "columns": parseInt(cols, 10),
            "rows": parseInt(rows, 10),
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
                    for (var j = 1; j <= parseInt(cols, 10) ; j++) {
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
            if (grid.columns < parseInt(cols, 10)) {
                for (var i = grid.columns + 1; i <= parseInt(cols, 10); i++) {
                    for (var j = 1; j <= parseInt(rows, 10); j++) {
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
                    setRows(response.data.grid.rows.toString());
                    setCols(response.data.grid.columns.toString());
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

    function hasErrors(field: string) {
        return field==""
    }

    // check for decimal numbers ?? idk
    function onUpdate() {
        if (location === originalLocationValue && rows === originalRowsValue && cols === originalColsValue) {
            createAlert("No change made", "There's nothing to update because you haven't made any changes!");
            return;
        }
        setModal(true);
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Edit Grid" type="md-arrow-round-back"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Edit {gridName} Grid</Label>
                    <TextInput
                            label='Grid Name'
                            value={location}
                            error={hasErrors(location)}
                            mode={'outlined'}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => setLocation(text)}/>
                        <HelperText
                            type="error"
                            visible={hasErrors(location)}
                            style={styles.helper}
                            theme={theme}
                            >
                            Grid Name cannot be blank.
                        </HelperText>
                        <TextInput
                            label='Number of Rows'
                            value={rows}
                            error={hasErrors(rows)}
                            mode={'outlined'}
                            keyboardType={'numeric'}
                            returnKeyType="done"
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => setRows(text)}/>
                        <HelperText
                            type="error"
                            visible={hasErrors(rows)}
                            style={styles.helper}
                            theme={theme}
                            >
                            Number of rows cannot be blank. 
                        </HelperText>
                        <TextInput
                            label='Number of Columns'
                            value={cols}
                            mode={'outlined'}
                            error={hasErrors(cols)}
                            keyboardType={'decimal-pad'}
                            returnKeyType="done"
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => setCols(text)}/>
                        <HelperText
                            type="error"
                            visible={hasErrors(cols)}
                            style={styles.helper}
                            theme={theme}
                            >
                            Number of columns cannot be blank.
                        </HelperText>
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
                            Grid to have the location {location} with {rows} rows and {cols} columns? </Text>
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