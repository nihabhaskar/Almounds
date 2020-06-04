import React, { useState, useEffect } from 'react';
import { useFonts } from '@use-expo/font';
import { Form, Label, Button, Item, Input } from 'native-base';
import { View, Text, Modal, Alert, StyleSheet, Dimensions } from 'react-native';
import { TextInput, DefaultTheme, HelperText } from 'react-native-paper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { AppLoading } from 'expo';
import Spinner from 'react-native-loading-spinner-overlay';
import Header from '../components/Header';
import api from '../conf'
import { showMessage, hideMessage } from "react-native-flash-message";

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
    confirmContainer: {
        top: "14%",
        left: ".25%",
        width: "90%",
        height: "20%",
        backgroundColor: "#24E03A",
        flexDirection: "row",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginBottom: .011 * height,
    },
    cancelContainer: {
        top: "14%",
        left: ".25%",
        width: "90%",
        height: "20%",
        backgroundColor: "#E03024",
        flexDirection: "row",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginBottom: .011 * height,
    },
    // Button text
    buttonText: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
        width: "90%",
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
    },
    // Entry form
    form1: {
        backgroundColor: "#fff",
        width: "90%",
        alignSelf: 'center',
        position: 'absolute',
        justifyContent: 'space-between'
    },
    // Entry form
    form: {
        backgroundColor: "#fff",
        width: "90%",
        alignSelf: 'center',
        position: 'absolute',
        justifyContent: 'space-between',
        marginTop: '20%',
    },
    helper: {
        alignSelf: 'flex-end',
        justifyContent: 'center',
        width: "100%",
        backgroundColor: "#FFFFFF",
        fontFamily: "Quicksand-Medium",
        flex: 1,
    },
    input: {
        alignSelf: 'flex-end',
        justifyContent: 'center',
        width: "100%",
        backgroundColor: "#FFFFFF",
        flex: 1,
    },
    submitContainer: {
        top: "14%",
        left: ".25%",
        width: "90%",
        height: "20%",
        backgroundColor: "#24E056",
        flexDirection: "row",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginBottom: .011 * height,
    },
    editContainer: {
        top: "14%",
        left: ".25%",
        width: "90%",
        height: "20%",
        backgroundColor: "#4DC1F7",
        flexDirection: "row",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginBottom: .011 * height,
    },
    disabledContainer: {
        marginLeft: 0.009 * width,
        top: '10%',
        left: '.25%',
        width: "90%",
        height: "20%",
        backgroundColor: "#B3B3B3",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
    },
    text: {
        fontFamily: 'Quicksand-Medium',
    },
    // Field names
    field: {
        fontFamily: "Quicksand-Bold",
    },
    label: {
        alignSelf: 'center',
        width: "104%",
        fontFamily: "Quicksand-Medium",
        fontSize: 0.045 * width,
        textAlign: 'center',
        
    },
    titleLabel: {
        alignSelf: 'center',
        fontSize: 0.13 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        paddingBottom: 0.05 * height,
    },
    // Stockpile title
    title: {
        alignSelf: 'center',
        fontSize: 0.13 * width,
        fontFamily: "Quicksand-Bold",
        bottom: "5%",
        textAlign: 'center',
        paddingTop: "50%",
    },
    subtitle: {
        alignSelf: 'center',
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Medium",
        bottom: "5%",
        textAlign: 'center',
        paddingTop: "5%",
    },
    spinnerTextStyle: {
        color: '#FFF'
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

// Error strings
let rowString = "";
let colString = "";
let nameString = "";
let disabled = false;
let type = ""

export default function AddGrid(props) {
    const [isLoaded] = useFonts(customFonts);
    const [location, setLocation] = useState('');
    const [rows, setRows] = useState('');
    const [cols, setCols] = useState('');
    const [modal, setModal] = useState(false);
    const [spinner, setSpinner] = useState(false);
    const [activeGrids, setActiveGrids] = useState([]);
    const [deletedGrids, setDeletedGrids] = useState([]);

    // Error booleans
    const [firstRows, setFirstRows] = useState(true)
    const [firstCols, setFirstCols] = useState(true)
    const [firstName, setFirstName] = useState(true)
    const [nothingChanged, setNothingChanged] = useState(true);

    const createAlert = (grid: object) =>
    Alert.alert(
      "Grid already exists",
      "If you meant to edit this grid, select Edit Grid.",
      [
          // This should go to the grid page, not edit griddsssss
        { text: "Edit Grid", onPress: () => props.navigation.navigate('Edit Grid', {grid: grid}) }, { text: "Cancel", onPress: () => console.log("User cancelled creation of a duplicate grid") }
      ],
      { cancelable: false }
    );

    useEffect(() => {
        findallGrids();
    }, [])

    async function findallGrids() {
        let apiActiveUrl: string = '/api/grids/getallactivegrids';
        let apiDeletedUrl: string = '/api/grids/getalldeletedgrids';

        await api.get(apiActiveUrl)
        .then(function(response) {
            console.log("Got active grids");
            setActiveGrids(response.data.grids)
        })

        await api.get(apiDeletedUrl)
        .then(function(response) {
            console.log("Got deleted grids");
            setDeletedGrids(response.data.grids)
        })
    }

    async function gridExists() {
        let apiBaseUrl: string = '/api/grids/getgrid';
        let payload: object = {
            params: {
                location: location,
            }
        };

        await api.get(apiBaseUrl, payload)
            .then(function(response) {
                // Ask if they want to restore this grid
                if (response.data.grid.is_deleted) {
                    console.log("This grid exists, but it has been deleted")
                    setRows(response.data.grid.rows.toString());
                    setCols(response.data.grid.columns.toString());
                    setModal(true);
                // Ask if they want to edit that grid instead
                } else {
                    console.log("This grid already exists");
                    let apiBaseUrl: string = '/api/grids/getgrid';
                    api.get(apiBaseUrl, {
                        params: {
                            location: location
                        }
                    })
                    .then(function(response) {
                        createAlert(response.data.grid);
                    })
                }
            })
            .catch(function() {
                console.log("No grid with the same name, woohoo")
                props.navigation.navigate('Add Grid Details', {rows: parseInt(rows, 10), cols: parseInt(cols, 10), name: location})
            })
    }

    const reAdd = async () => {
        setSpinner(true);
        let apiBaseUrl: string = '/api/grids/restoregrid';
        let apiCellUrl: string = '/api/grid_cells/restoregridcell';  
        let apiGridUrl: string = '/api/grids/getgrid';  
        let payload : object = {
            "location": location
        };
        await api.put(apiBaseUrl, payload)
        .then(async function(response) {
            console.log("Grid is restored");
            let payloadGrid: object = {
                params: {
                    location: location
                }
            }
            await api.get(apiGridUrl, payloadGrid)
            .then( async function(response) {
                let apifindGridUrl: string = '/api/grid_cells/findallcellsofgrid';
                let payloadfind: object = {
                    params: {
                        grid: response.data.grid.id,
                    }
                };
                await api.get(apifindGridUrl, payloadfind)
                .then (async function(response) {
                    for (let i = 0; i < response.data.grid_cells.length; i++) {
                        let payloadCell : object = {
                            "id": response.data.grid_cells[i].id
                        }
                        await api.put(apiCellUrl, payloadCell)
                        .then (function(response) {
                            console.log("Successfully restored grid cell")
                        })
                    }
                        
                })
            })
            .catch(function(error) {
                console.log("Grid is not restored");
            })
        })
        setModal(false);
        showMessage({
            message: "Grid Restore Success",
            description: "Grid " + location + " was restored.",
            type: "success"
        });
        props.navigation.navigate("Manage Grids")
    }

    // Entering text functions
    const enterName = (text: string) => {
        setLocation(text);
        setFirstName(false);
        setNothingChanged(false);
    }
    const enterRows = (text: string) => {
        setRows(text);
        setFirstRows(false);
        setNothingChanged(false);
    }
    const enterCols = (text: string) => {
        setCols(text);
        setFirstCols(false);
        setNothingChanged(false);
    }

    // Error checker for rows
    function hasErrorRows(field: string) {
        if (firstRows) {
            return false;
        } else {
            if (field=="") {
                rowString="This is a required field.";
                return true;
            }
            if (isNaN(field)) {
                rowString="Number of rows must be a number."
                return true;
            }
            if (parseInt(field, 10) == 0) {
                rowString="Number of rows must be more than 0."
                return true;
            }
            if (field.indexOf(".") != -1) {
                rowString="Number of rows must be a whole number.";
                return true;
            }
            if (parseInt(field, 10) > 50) {
                rowString="Number of rows cannot be greater than 50.";
                return true;
            }
            return false;
        }
    }

    // Error check for cols
    function hasErrorCols(field: string) {
        if (firstCols) {
            return false;
        } else {
            if (field=="") {
                colString="This is a required field.";
                return true;
            }
            if (isNaN(field)) {
                colString="Number of columns must be a number."
                return true;
            }
            if (parseInt(field, 10) == 0) {
                colString="Number of columns must be more than 0."
                return true;
            }
            if (field.indexOf(".") != -1) {
                colString="Number of columns must be a whole number.";
                return true;
            }
            if (parseInt(field, 10) > 26) {
                colString="Number of columns cannot be greater than 26.";
                return true;
            }
            return false;
        }
    }

    // Error check for location
    function hasErrorLocationBox(field: string) {
        type = "error"
        if (firstName) {
            return false;
        } else {
            if (field=="") {
                nameString="This is a required field.";
                return true;
            } else {
                type ="info";
            }
            return false;
        }
    }

    // Error check for location
    function hasErrorLocationText(field: string) {
        type = "error"
        disabled = false;
        if (firstName) {
            return false;
        } else {
            if (field=="") {
                nameString="This is a required field.";
                return true;
            }
            if (deletedGrids.map(function(e) { return e.location}).indexOf(field) != -1) {
                disabled = true;
                type="info"
                nameString="This grid has been deleted.";
                return true;
            }
            if (activeGrids.map(function(e) { return e.location}).indexOf(field) != -1) {
                disabled = true;
                type="info"
                nameString="This grid already exists."
                return true;
            }
            return false;
        }
    }
    function Button2 () {
        if (hasErrorLocationText(location) && nameString === "This grid has been deleted.") {
            return (
                <Button style={styles.editContainer} onPress={() => gridExists()} >
                    <Text style={styles.buttonText}>Restore Grid</Text>
                </Button>
            );
        } else if (hasErrorLocationText(location) && nameString === "This grid already exists.") {
            return (
                <Button style={styles.editContainer} onPress={() => goToEdit()} >
                    <Text style={styles.buttonText}>Edit Grid</Text>
                </Button>
            );
        } else {
            return <></>
        }
    }

    async function goToEdit() {
        let apiBaseUrl: string = '/api/grids/getgrid';
        let payload: object = {
            params: {
                location: location,
            }
        }
        api.get(apiBaseUrl, payload)
        .then(function(response) {
            props.navigation.navigate('Edit Grid', {grid: response.data.grid})
        })
    };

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
                            mode={'outlined'}
                            value={location}
                            error={hasErrorLocationBox(location)}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => enterName(text)}/>
                        <HelperText
                            type={type}
                            visible={hasErrorLocationText(location)}
                            style={styles.helper}
                            theme={theme}
                            >
                            {nameString}
                        </HelperText>
                        <TextInput
                            label='Number of Rows'
                            mode={'outlined'}
                            disabled={disabled}
                            value={rows}
                            error={hasErrorRows(rows)}
                            keyboardType={'numeric'}
                            returnKeyType="done"
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => enterRows(text)}/>
                        <HelperText
                            type="error"
                            visible={hasErrorRows(rows)}
                            style={styles.helper}
                            theme={theme}
                            >
                            {rowString} 
                        </HelperText>
                        <TextInput
                            label='Number of Columns'
                            mode={'outlined'}
                            disabled={disabled}
                            value={cols}
                            error={hasErrorCols(cols)}
                            keyboardType={'decimal-pad'}
                            returnKeyType="done"
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => enterCols(text)}/>
                        <HelperText
                            type="error"
                            visible={hasErrorCols(cols)}
                            style={styles.helper}
                            theme={theme}
                            >
                            {colString}
                        </HelperText>
                        <Button style={(nothingChanged || hasErrorRows(rows) || hasErrorCols(cols) || hasErrorLocationText(location) || firstRows || firstCols || firstName) ? styles.disabledContainer : styles.submitContainer} disabled={nothingChanged || hasErrorRows(rows) || hasErrorCols(cols) || hasErrorLocationText(location) || firstRows || firstCols || firstName} onPress={() => gridExists()} >
                            <Text style={styles.buttonText}>Submit</Text>
                        </Button>
                        <Button2/>
                    </Form>
                    <Modal visible={modal}>
                        <Form style={styles.form1}>
                            <Label style={styles.title}>Restoring Deleted Grid</Label>
                            <Label style={styles.subtitle}>This grid has been deleted, you can either restore this grid if it is of the same name, or choose another name for your new grid. </Label>
                            <View>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>Grid Name:</Label>
                                    <Input placeholder={location} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>Rows:</Label>
                                    <Input placeholder={rows.toString()} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>Cols:</Label>
                                    <Input placeholder={cols.toString()} disabled={true} />
                                </Item>
                                <Button style={styles.confirmContainer} onPress={() => reAdd()} >
                                    <Text style={styles.buttonText}>Restore</Text>
                                </Button>
                                <Button style={styles.cancelContainer} onPress={() => setModal(false)} >
                                    <Text style={styles.buttonText}>Cancel</Text>
                                </Button>
                                <Spinner
                                    visible={spinner}
                                    textContent={'Restoring Grid...'}
                                    textStyle={styles.spinnerTextStyle}
                                />
                            </View>
                        </Form>
                    </Modal>
                </KeyboardAwareScrollView>
            </View>
        );
    }
}