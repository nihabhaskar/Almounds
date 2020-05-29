import React, {useState} from 'react';
import { useFonts } from '@use-expo/font';
import { Form, Label, Button } from 'native-base';
import { View, Text, Modal, Alert, StyleSheet, Dimensions } from 'react-native';
import { TextInput, DefaultTheme, HelperText } from 'react-native-paper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { AppLoading } from 'expo';
import Header from '../components/Header';
import api from '../conf'

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
    button: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
    },
    button1: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Medium",
        fontWeight: "500",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
        width: "90%",
    },
    submitContainer: {
        top: "70%",
        width: "100%",
        backgroundColor: "#24E056",
        flexDirection: "row",
        justifyContent: "center",
        borderRadius: .011 * height,
    },
    buttonCont1: {
        top: "10%",
        width: "80%",
        backgroundColor: "#A8A8A8",
        flexDirection: "row",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .011 * height,
    },
    buttonRow: {
        width: "90%",
        alignSelf: 'center',
        justifyContent: "flex-end",
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    field: {
        fontWeight: "bold",
        fontFamily: 'Quicksand-Bold',
    },
    form: {
        backgroundColor: "#fff",
        width: "90%",
        alignSelf: 'center',
        alignItems: 'center',
        position: 'absolute',
        justifyContent: 'center',
    },
    noerrorinput: {
        alignSelf: 'flex-end',
        justifyContent: 'center',
        width: "100%",
        backgroundColor: "#FFFFFF",
        flex: 1,
        marginBottom: 20,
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
    label1: {
        alignSelf: 'center',
        width: "75%",
        textAlign: "center",
        fontSize: 0.06 * width,
        fontFamily: "Quicksand-Medium",
    },
    text: {
        fontFamily: 'Quicksand-Medium',
    },
    titleLabel: {
        alignSelf: 'center',
        fontSize: 0.13 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        paddingBottom: 0.05 * height,
    },
    // Add button
    addContainer: {
        width: "90%",
        height: "16%",
        backgroundColor: "#24E056",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginTop: .03 * height,
    },
  });

const fontConfig = {
    regular: {
        fontFamily: 'Quicksand-Medium',
    },
    medium: {
        fontFamily: 'Quicksand-Bold',
    }
};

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

export default function AddGrid(props) {
    const [isLoaded] = useFonts(customFonts);
    const [location, setLocation] = useState('');
    const [rows, setRows] = useState(0);
    const [cols, setcols] = useState(0);
    const [tempRows, setTempRows] = useState('');
    const [tempCols, setTempCols] = useState('');
    const [modal, setModal] = useState(false);
    const [reModal, setReModal] = useState(false);
    const [grid, setGrid] = useState(null);
    const [confirmButton, setConfirmButton] = useState(false);
    const [errorRows, setErrorRows] = useState(false);
    const [errorCols, setErrorCols] = useState(false);
    const [errorName, setErrorName] = useState(false);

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
        if (location === '' || tempRows === '' || tempCols === '') {
            createAlert("Incomplete fields", "Make sure to enter values for all fields that are required for a grid");
            return;
        }
        if (isNaN(parseInt(tempRows, 10))){
            createAlert("Rows is not a number", "Your number of rows must be a number!");
            return;
        } else {
            setRows(parseInt(tempRows, 10));
        }
        if (isNaN(parseInt(tempCols, 10))){
            createAlert("Columns is not a number", "Your number of columns must be a number!");
            return;
        } else {
            setcols(parseInt(tempCols, 10));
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
            "columns": cols,
            "rows": rows,
            "location": location,
            "cells": (rows * cols)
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
                for(var j = 1; j <= cols; j++) {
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
    function hasErrors(field: string) {
        //setErrorRows(field.includes('.'));
        return field.includes('.');
    }

    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            <View style={{flex: 1}}>
                <Header {...props} name="Add Grid" type="md-arrow-round-back"/>
                <KeyboardAwareScrollView 
                    style={{ backgroundColor: '#ffffff' }}
                    resetScrollToCoords={{ x: 0, y: 0 }}
                    contentContainerStyle={styles.container}
                    scrollEnabled={true}>
                    <Form style={styles.form}>
                        <Label style={styles.titleLabel}>Add Grid Info</Label>
                            <TextInput
                                label='Grid Name'
                                value={location}
                                error={errorName}
                                mode={'outlined'}
                                placeholder="West"
                                style={styles.input}
                                theme={theme}
                                onChangeText={text => setLocation(text)}/>
                            <HelperText
                                type="error"
                                visible={hasErrors(tempRows)}
                                style={styles.helper}
                                theme={theme}
                                >
                                You can't have less than a full row
                            </HelperText>
                            <TextInput
                                label='Number of Rows'
                                value={tempRows}
                                error={errorRows}
                                mode={'outlined'}
                                keyboardType={'numeric'}
                                returnKeyType="done"
                                placeholder="9"
                                style={styles.input}
                                theme={theme}
                                onChangeText={text => setTempRows(text)}/>
                            <HelperText
                                type="error"
                                visible={hasErrors(tempRows)}
                                style={styles.helper}
                                theme={theme}
                                >
                                You can't have less than a full row
                            </HelperText>
                            <TextInput
                                label='Number of Columns'
                                value={tempCols}
                                mode={'outlined'}
                                placeholder="9"
                                keyboardType={'decimal-pad'}
                                returnKeyType="done"
                                style={styles.input}
                                theme={theme}
                                onChangeText={text => setTempCols(text)}/>
                            <HelperText
                                type="error"
                                visible={hasErrors(tempCols)}
                                style={styles.helper}
                                theme={theme}
                                >
                                You can't have less than a full column
                            </HelperText>
                            <Button style={styles.addContainer} disabled={confirmButton} onPress={() => showModal()} >
                                <Text style={styles.button}>Submit</Text>
                            </Button>

                            
                        <Modal visible={modal}>
                                <View style={styles.container}>
                                    <Text style={styles.label1}>Are you sure that you want to create the {location} Grid with {rows} rows and {cols} columns? </Text>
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
}