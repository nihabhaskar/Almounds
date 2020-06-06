import React, { useState } from 'react';
import { Form, Label, Text, Item, Input } from 'native-base';
import { View, Alert, Modal, StyleSheet, Dimensions } from 'react-native';
import { Button } from 'react-native-elements';
import Spinner from 'react-native-loading-spinner-overlay';
import Header from '../components/Header';
import { TextInput, DefaultTheme, HelperText } from 'react-native-paper';
import { AppLoading } from 'expo';
import { useFonts } from '@use-expo/font';
import api from '../conf';
import { showMessage, hideMessage } from "react-native-flash-message";
import { AuthContext } from '../navigation/context';
import i18n, { changeLocaleLanguage } from '../locales/translations';

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
    notif: {
        fontFamily: "Quicksand-Medium"
    },
    notiftitle: {
      fontFamily: "Quicksand-Bold"
    },
    editButton: {
        backgroundColor: "#24E056",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    editCellsButton: {
        backgroundColor: "#4DC1F7",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    disabledButton: {
        backgroundColor: "#B3B3B3",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    cancelButton: {
        backgroundColor: "#EB2E00",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    buttonWrapper: {
        marginTop: "7%",
        width: '90%',
        alignSelf: 'center',
    },
    buttonWrapper2: {
        marginBottom: "7%",
        width: '90%',
        alignSelf: 'center',
    },    
    buttonWrapper3: {
        marginBottom: "7%",
        width: '80%',
        alignSelf: 'center',
    },
    buttonText: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        color: "#FFFFFF",
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    container1: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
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
        fontFamily: "Quicksand-Medium",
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
        marginBottom: "10%",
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
    cancelContainer: {
        marginTop: '4%',
        width: "90%",
        height: "15%",
        backgroundColor: "#E03024",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
    },
    cancelContainer2: {
        width: "90%",
        height:"10%",
        marginTop: "3%",
        backgroundColor: "#B3B3B3",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height
    },
    addContainer: {
        marginTop: '4%',
        width: "90%",
        height: "15%",
        backgroundColor: "#24E03A",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
    },
    spinner: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        alignItems: 'center',
        justifyContent: 'center',
    },
    spinnerTextStyle: {
        color: '#FFF',
        fontFamily: 'Quicksand-Medium',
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
let enabled = 0;
let disabled = 0;

export default function EditGrid(props) { 
    const [isLoaded] = useFonts(customFonts);
    const [originalLocationValue, setOriginalLocationValue] = useState(props.route.params.grid.location);
    const [originalRowsValue, setOriginalRowsValue] = useState(props.route.params.grid.rows.toString());
    const [originalColsValue, setOriginalColsValue] = useState(props.route.params.grid.columns.toString());
    const [grid, setGrid] = useState(props.route.params.grid);
    const [location, setLocation] = useState(props.route.params.grid.location);
    const [rows, setRows] = useState(props.route.params.grid.rows.toString());
    const [cols, setCols] = useState(props.route.params.grid.columns.toString());
    const [gridName, setGridName] = useState(props.route.params.grid.location);

    const [modal, setModal] = useState(false);
    const [deleteModal, setDeleteModal] = useState(false);
    const [deleteButton, setDeleteButton] = useState(false);
    const [confirmButton, setConfirmButton] = useState(false);

    const [spinner, setSpinner] = useState(false);

    const [firstRows, setFirstRows] = useState(true)
    const [firstCols, setFirstCols] = useState(true)
    const [firstName, setFirstName] = useState(true)
    const [nothingChanged, setNothingChanged] = useState(true);

    //language
    const { getCurrUser, setCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language);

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
        setSpinner(true);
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
        
        if (location.trim() !== grid.location) {
            let apiGridLoc: string = '/api/grids/editgridlocation';
            let locPayload : object = {
                "location": location.trim(),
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
                }
            )
            .catch(function() {
                console.log("This shouldn't happen");
            })
            setModal(false);
            setConfirmButton(false);
            setNothingChanged(true);
            setFirstName(true);
            setFirstCols(true);
            setFirstRows(true);
            setSpinner(false);
            showMessage({
                message: i18n.t("EditGridCells.UpdateS"),
                description: i18n.t("EditGridCells.Grid") + location + i18n.t("EditGridCells.Updated"),
                type: "success",
                textStyle: styles.notif,
                titleStyle: styles.notiftitle,
            });
        } else {
            createAlert(i18n.t("EditGrid.Invalid"), i18n.t("EditGrid.AlreadyC"));
            setConfirmButton(false);
        }
    }

    const onDelete = async () => {
        setDeleteButton(true);
        setSpinner(true);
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
        showMessage({
            message: i18n.t("EditGrid.DeletionS"),
            description: location + i18n.t("EditGrid.Deleted"),
            type: "success",
            textStyle: styles.notif,
            titleStyle: styles.notiftitle,
        });
        props.navigation.navigate("Edit Grids")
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
                rowString=i18n.t("AddGrid.Required");
                return true;
            }
            if (isNaN(field)) {
                rowString=i18n.t("AddGrid.RowNum");
                return true;
            }
            if (parseInt(field, 10) == 0) {
                rowString=i18n.t("AddGrid.RowMin");
                return true;
            }
            if (field.indexOf(".") != -1) {
                rowString=i18n.t("AddGrid.RowWhole");
                return true;
            }
            if (parseInt(field, 10) > 50) {
                rowString=i18n.t("AddGrid.RowMax");
                return true;
            }
            if (parseInt(field, 10) < parseInt(originalRowsValue, 10)) {
                rowString=i18n.t("EditGrid.RowSmaller");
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
                colString=i18n.t("AddGrid.Required")
                return true;
            }
            if (isNaN(field)) {
                colString=i18n.t("AddGrid.ColNum")
                return true;
            }
            if (parseInt(field, 10) == 0) {
                colString=i18n.t("AddGrid.ColMin")
                return true;
            }
            if (field.indexOf(".") != -1) {
                colString=i18n.t("AddGrid.ColWhole");
                return true;
            }
            if (parseInt(field, 10) > 25) {
                colString=i18n.t("AddGrid.ColMax");
                return true;
            }
            if (parseInt(field, 10) < parseInt(originalColsValue, 10)) {
                colString=i18n.t("EditGrid.ColSmaller");
                return true;
            }
            return false;
        }
    }

    // Error check for location
    function hasErrorLocation(field: string) {
        if (firstName) {
            return false;
        } else {
            if (location.trim()=="") {
                nameString=i18n.t("AddGrid.Required");
                return true;
            }
            if (location.charAt(0).toUpperCase() != field.charAt(0)) {
                nameString=i18n.t("AddGrid.Capital");
                return true;
            }
            return false;
        }
    }

    function hasErrorUnchanged() {
        if (nothingChanged) {
            return false;
        } else {
            if (location.trim() === originalLocationValue && rows === originalRowsValue && cols === originalColsValue) {
                return true;
            }
            return false;
        }
    }  
    async function onChange() {  
        await findDisabled();
        setModal(true);
    }
    
    async function findDisabled() {
        enabled = 0;
        disabled = 0;
        let apiBaseUrl: string = '/api/grid_cells/findallcellsofgrid';
        let payload: object = {
            params: {
                grid: grid.id
            }
        };
        await api.get(apiBaseUrl, payload)
            .then (function(response) {
                enabled = 0;
                disabled = 0;
                for (let i = 0; i < response.data.grid_cells.length; i++) {
                    if (response.data.grid_cells[i].is_invalid === true) {
                        disabled = disabled + 1;
                    } else {
                        enabled = enabled + 1;
                    }
                }
                enabled = (rows * cols) - disabled;
            })
            .catch(function() {
                console.log("This shouldn't happen");
            })
        enabled = (rows * cols) - disabled;


    }

    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            <View style={{flex: 1}}>
                <Header {...props} name={i18n.t("EditGrid.Header")} type="md-arrow-round-back"/>
                <View style={styles.container}>
                    <Form style={styles.form}>
                        <Label style={styles.titleLabel}>{i18n.t("EditGrid.Edit")}{gridName}{i18n.t("EditGrid.GridS")}</Label>
                        <TextInput
                            label={i18n.t("AddGrid.Name")}
                            value={location}
                            error={hasErrorLocation(location)}
                            mode={'outlined'}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => enterName(text)}/>
                        <HelperText
                            type="error"
                            visible={hasErrorLocation(location)}
                            style={styles.helper}
                            theme={theme}
                            >
                            {nameString}
                        </HelperText>
                        <TextInput
                            label={i18n.t("AddGrid.NumRows")}
                            value={rows}
                            error={hasErrorRows(rows)}
                            mode={'outlined'}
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
                            label={i18n.t("AddGrid.NumCols")}
                            value={cols}
                            mode={'outlined'}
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
                        <HelperText
                            type="error"
                            visible={hasErrorUnchanged()}
                            style={styles.helper}
                            theme={theme}
                            >
                            {i18n.t("EditGrid.NoUps")}
                        </HelperText>
                        <Button title={i18n.t("EditGrid.Update")} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper2} buttonStyle={styles.editButton} disabledTitleStyle={styles.buttonText} disabledStyle={styles.disabledButton} disabled={(nothingChanged || hasErrorRows(rows) || hasErrorCols(cols) || hasErrorLocation(location) || hasErrorUnchanged())} onPress={() => onChange()}/>
                        <Button title={i18n.t("EditGridCells.Header")} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper2} buttonStyle={styles.editCellsButton} onPress={() => editCells()}/>
                        <Button title={i18n.t("EditGrid.Delete")} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper2} buttonStyle={styles.cancelButton} onPress={() => setDeleteModal(true)}/>
                    </Form>
                    <Modal visible={modal}>
                        <Form style={styles.form}>
                            <Label style={styles.title}>{i18n.t("EditGrid.UpdateG")}</Label>
                            <View>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t("EditGridCells.Name")}</Label>
                                    <Input style={styles.text} placeholder={location} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t("EditGridCells.Rows")}</Label>
                                    <Input style={styles.text} placeholder={rows.toString()} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t("EditGridCells.Cols")}</Label>
                                    <Input style={styles.text} placeholder={cols.toString()} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t("EditGridCells.Active")}</Label>
                                    <Input style={styles.text} placeholder={enabled.toString()} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t("EditGridCells.Disabled")}</Label>
                                    <Input style={styles.text} placeholder={disabled.toString()} disabled={true} />
                                </Item>
                                <Button title={i18n.t("EditGrid.Update")} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.editButton} onPress={() => onSubmit()}/>
                                <Button title={i18n.t("AddGrid.Cancel")} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.cancelButton} onPress={() => setModal(false)}/>
                                <Spinner
                                        visible={spinner}
                                        textContent={i18n.t("EditGrid.Updating")}
                                        textStyle={styles.spinnerTextStyle}
                                />
                            </View>
                        </Form>
                    </Modal>
                    <Modal visible={deleteModal}>
                        <View style={styles.container1}>
                            <Label style={styles.title}>{i18n.t("EditGrid.ConfirmD")}</Label>
                            <Text style={styles.label1}>{i18n.t("EditGrid.Sure")}{grid.location}{i18n.t("EditGrid.Grid")}{grid.location}{i18n.t("EditGrid.Views")}</Text>
                            <Button title={i18n.t("EditGrid.Delete")} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper3} buttonStyle={styles.editButton} onPress={() => onDelete()}/>
                            <Button title={i18n.t("AddGrid.Cancel")} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper3} buttonStyle={styles.cancelButton} onPress={() => setDeleteModal(false)}/>
                            <Spinner
                                visible={spinner}
                                textContent={i18n.t("EditGrid.Deleting")}
                                textStyle={styles.spinnerTextStyle}
                            />
                        </View>
                    </Modal>
                </View>
            </View>
        );
    };
};