import React, {useState} from 'react';
import { Form, Input, Item, Label, Button } from 'native-base';
import { View, Text, Modal, Alert } from 'react-native';
import { styles } from '../style/AddGridStyle';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Header from '../components/Header';
import api from '../conf'

export default function AddGrid(props) {
    const [location, setLocation] = useState('');
    const [rows, setRows] = useState(0);
    const [columns, setColumns] = useState(0);
    const [tempRows, setTempRows] = useState('');
    const [tempColumns, setTempColumns] = useState('');
    const [modal, setModal] = useState(false);
    const [reModal, setReModal] = useState(false);
    const [grid, setGrid] = useState(null);
    const [confirmButton, setConfirmButton] = useState(false);

    const createAlert = (title:string, body:string) =>
    Alert.alert(
      title,
      body,
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

    const showModal = () => {
        if (location === '' || tempRows === '' || tempColumns === '') {
            createAlert("Incomplete fields", "Make sure to enter values for all fields that are required for a grid");
            return;
        }
        if (isNaN(parseInt(tempRows, 10))){
            createAlert("Rows is not a number", "Your number of rows must be a number!");
            return;
        } else {
            setRows(parseInt(tempRows, 10));
        }
        if (isNaN(parseInt(tempColumns, 10))){
            createAlert("Columns is not a number", "Your number of columns must be a number!");
            return;
        } else {
            setColumns(parseInt(tempColumns, 10));
        }
        setModal(true);
    }

    const hideModal = () => {
        setModal(false);
        setConfirmButton(false);
    }

    const onSubmit = async () => {
        setConfirmButton(true);
        let grid = null
        let apiBaseUrl: string = '/api/grids/creategrid';

        let payload : object = {
            "columns": columns,
            "rows": rows,
            "location": location,
            "cells": (rows * columns)
        };
        setModal(false);
        await api.post(apiBaseUrl, payload)
            .then(async function() {
                let apiGridURl: string = '/api/grids/getgrid';
                await api.get(apiGridURl, {
                    params: {
                        location: location
                    }
                }).then(function(response) {
                        grid = response.data.grid
                    })
                    .catch(function(){
                        console.log("failed get")
                    });
            })
            .catch(function() {
                console.log("failed adding grid")
            });
        if (grid !== null) {
            createAlert("Creating Grid and Cells", "Please Wait")
            for (var i = 1; i <= rows; i++) {
                for(var j = 1; j <= columns; j++) {
                    let cellBaseURL: string = '/api/grid_cells/addgridcell';
                    let cellPayload : object = {
                        "grid": grid.id,
                        "col": j,
                        "row": i,
                    };
                    await api.post(cellBaseURL, cellPayload)
                    .then(function() {
                        console.log("created grid cell");
                    })
                    .catch(function () {
                        console.log("error on creation of grid cell")
                    });
                }  
            }
            setModal(false);
            props.navigation.navigate('Edit Grid Cells', {currentGrid: grid, screenFrom: "addgrid"});
        } else {
            let apiGridURl: string = '/api/grids/getgrid'; 
            await api.get(apiGridURl, {
                params: {
                    location: location
                }
            }).then(function(response) {
                    grid = response.data.grid
                    setGrid(grid);
                })
                .catch(function(){
                    console.log("failed get")
            });
            if (grid.is_deleted) {
                setReModal(true);
            } else {
                createAlert("Sorry", "That grid was already created, navigate to edit grids to modify it.")
            }
        }

    }

    const reAdd = async () => {
        if (grid) {
            let apiBaseUrl: string = '/api/grids/restoregrid'    
            let payload : object = {
                "location": grid.location
            };
            await api.put(apiBaseUrl, payload)
            .then( function(response) {
                console.log("Grid is restored");
            })
            .catch(function(error) {
                console.log("Grid is not restored");
            })
            setReModal(false);
            props.navigation.navigate("Manage Grids")
        }
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Add Grid" type="md-arrow-round-back"/>
            <KeyboardAwareScrollView 
                style={{ backgroundColor: '#ffffff' }}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container}
                scrollEnabled={true}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Enter New Grid Information</Label>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Location:</Label>
                        <Input style={styles.text} placeholder="South" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLocation(text)} />
                    </Item>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Number of Rows:</Label>
                        <Input style={styles.text} placeholder="9" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTempRows(text)} />
                    </Item>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Number of Columns:</Label>
                        <Input style={styles.text} placeholder="9" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTempColumns(text)} />
                    </Item>
                    <View style={styles.buttonRow}>
                        <Button style={styles.buttonCont} disabled={confirmButton} onPress={() => showModal()} >
                            <Text style={styles.button}>Submit</Text>
                        </Button>
                    </View>
                    <Modal visible={modal}>
                            <View style={styles.container}>
                                <Text style={styles.label1}>Are you sure that you want to create the {location} Grid with {rows} rows and {columns} columns? </Text>
                                <Button style={styles.buttonCont1} disabled={confirmButton} onPress={() => onSubmit()} >
                                    <Text style={styles.button1}>Add {location}</Text>
                                </Button>
                                <Text></Text>
                                <Button style={styles.buttonCont1} disabled={confirmButton} onPress={() => hideModal()} >
                                    <Text style={styles.button1}>Oops, that was a mistake!</Text>
                                </Button>
                            </View>
                    </Modal>
                    <Modal visible={reModal}>
                            <View style={styles.container}>
                                <Text style={styles.label1}>Grid {location} with {grid ? grid.rows : 0} rows and {grid ? grid.columns : 0} {}
                                    columns is currently deleted do you want to want to re-add the grid? If you would like different dimensions please go to the edit grids page.</Text>
                                <Button style={styles.buttonCont1} onPress={() => reAdd()} >
                                    <Text style={styles.button1}>Re-add {location}</Text>
                                </Button>
                                <Text></Text>
                                <Button style={styles.buttonCont1} onPress={() => setReModal(false)} >
                                    <Text style={styles.button1}>Oops, that was a mistake!</Text>
                                </Button>
                            </View>
                    </Modal>
                </Form>
            </KeyboardAwareScrollView>
        </View>
    );
}