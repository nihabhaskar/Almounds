import React, { useState, useEffect } from 'react';
import { useFonts } from '@use-expo/font';
import { Form, Label, Item, Input } from 'native-base';
import { Button } from 'react-native-elements';
import { View, Text, Modal, Alert, StyleSheet, Dimensions } from 'react-native';
import { TextInput, DefaultTheme, HelperText } from 'react-native-paper';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { AppLoading } from 'expo';
import Spinner from 'react-native-loading-spinner-overlay';
import Header from '../components/Header';
import api from '../conf'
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
    submitButton: {
        backgroundColor: "#24E056",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    editButton: {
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

    //language
    const { getCurrUser, setCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language);

    const createAlert = (grid: object) =>
    Alert.alert(
      i18n.t("AddGrid.ExistsErrTitle"),
      i18n.t("AddGrid.ExistsErrBody"),
      [
          // This should go to the grid page, not edit griddsssss
        { text: i18n.t("AddGrid.EditGrid"), onPress: () => props.navigation.navigate('Edit Grid', {grid: grid}) }, { text: i18n.t("AddGrid.Cancel"), onPress: () => console.log("User cancelled creation of a duplicate grid") }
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
        .catch(function(response) {
            console.log("No Active Grids Exist")
        })

        await api.get(apiDeletedUrl)
        .then(function(response) {
            console.log("Got deleted grids");
            setDeletedGrids(response.data.grids)
        })
        .catch(function(response) {
            console.log("No Disabled Grids Exist")
        })
    }

    async function gridExists() {
        let apiBaseUrl: string = '/api/grids/getgrid';
        let payload: object = {
            params: {
                location: location.trim(),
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
                            location: location.trim()
                        }
                    })
                    .then(function(response) {
                        createAlert(response.data.grid);
                    })
                    .catch(function() {
                        console.log("This shouldn't happen");
                    })
                }
            })
            .catch(function() {
                console.log("No grid with the same name, woohoo")
                props.navigation.navigate('Add Grid Details', {rows: parseInt(rows, 10), cols: parseInt(cols, 10), name: location.trim()})
            })
    }

    const reAdd = async () => {
        setSpinner(true);
        let apiBaseUrl: string = '/api/grids/restoregrid';
        let apiCellUrl: string = '/api/grid_cells/restoregridcell';  
        let apiGridUrl: string = '/api/grids/getgrid';  
        let payload : object = {
            "location": location.trim()
        };
        await api.put(apiBaseUrl, payload)
        .then(async function(response) {
            console.log("Grid is restored");
            let payloadGrid: object = {
                params: {
                    location: location.trim()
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
                        .catch(function() {
                            console.log("This shouldn't happen");
                        })
                    }
                        
                })
                .catch(function() {
                    console.log("This shouldn't happen");
                })
            })
            .catch(function(error) {
                console.log("Grid is not restored");
            })
        })
        .catch(function() {
            console.log("This shouldn't happen");
        })
        setModal(false);
        showMessage({
            message: i18n.t("AddGrid.RestoreTitle"),
            description: i18n.t("AddGrid.Grid") + " " + location.trim() + i18n.t("AddGrid.RestoreBody"),
            type: "success",
            textStyle: styles.notif,
            titleStyle: styles.notiftitle,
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
            return false;
        }
    }

    // Error check for cols
    function hasErrorCols(field: string) {
        if (firstCols) {
            return false;
        } else {
            if (field=="") {
                colString=i18n.t("AddGrid.Required");
                return true;
            }
            if (isNaN(field)) {
                colString=i18n.t("AddGrid.ColNum");
                return true;
            }
            if (parseInt(field, 10) == 0) {
                colString=i18n.t("AddGrid.ColMin");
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
            return false;
        }
    }

    // Error check for location
    function hasErrorLocationBox(field: string) {
        type = "error"
        if (firstName) {
            return false;
        } else {
            if (field.trim()=="") {
                nameString=i18n.t("AddGrid.Required");
                return true;
            }
            if (field.charAt(0).toUpperCase() != field.charAt(0)) {
                nameString=i18n.t("AddGrid.Capital");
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
            if (field.trim()=="") {
                nameString=i18n.t("AddGrid.Required");
                return true;
            }
            if (field.trim().charAt(0).toUpperCase() != field.trim().charAt(0)) {
                nameString=i18n.t("AddGrid.Capital")
                return true;
            } 
            if (deletedGrids.map(function(e) { return e.location.trim()}).indexOf(field.trim()) != -1) {
                disabled = true;
                type="info"
                nameString=i18n.t("AddGrid.BeenDeleted")
                return true;
            }
            if (activeGrids.map(function(e) { return e.location}).indexOf(field.trim()) != -1) {
                disabled = true;
                type="info"
                nameString=i18n.t("AddGrid.Exists")
                return true;
            }
            return false;
        }
    }
    function Button2 () {
        if (hasErrorLocationText(location) && nameString === i18n.t("AddGrid.BeenDeleted")) {
            return (
                <Button title={i18n.t("AddGrid.RestoreG")} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.editButton} onPress={() => gridExists()}/>
            );
        } else if (hasErrorLocationText(location) && nameString === i18n.t("AddGrid.Exists")) {
            return (
                <Button title={i18n.t("AddGrid.Edit")} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.editButton} onPress={() => goToEdit()}/>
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
        .catch(function() {
            console.log("This shouldn't happen");
        })
    };

    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            <View style={{flex: 1}}>
                <Header {...props} name={i18n.t("AddGrid.Header")} type="md-arrow-round-back"/>
                <KeyboardAwareScrollView 
                    style={{ backgroundColor: '#ffffff' }}
                    resetScrollToCoords={{ x: 0, y: 0 }}
                    contentContainerStyle={styles.container}
                    scrollEnabled={true}>
                    <Form style={styles.form}>
                        <Label style={styles.titleLabel}>{i18n.t("AddGrid.AddGridInfo")}</Label>
                        <TextInput
                            label={i18n.t("AddGrid.Name")}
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
                            label={i18n.t("AddGrid.NumRows")}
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
                            label={i18n.t("AddGrid.NumCols")}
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
                        <Button title={i18n.t("AddGrid.Submit")} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.submitButton} disabledStyle={styles.disabledButton} disabledTitleStyle={styles.buttonText} disabled={nothingChanged || hasErrorRows(rows) || hasErrorCols(cols) || hasErrorLocationText(location) || firstRows || firstCols || firstName} onPress={() => gridExists()}/>
                        <Button2/>
                    </Form>
                    <Modal visible={modal}>
                        <Form style={styles.form1}>
                            <Label style={styles.title}>{i18n.t("AddGrid.Restoring")}</Label>
                            <Label style={styles.subtitle}>{i18n.t("AddGrid.DeletedSubtitle")}</Label>
                            <View>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t("AddGrid.Name")}:</Label>
                                    <Input placeholder={location} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t("AddGrid.Rows")}:</Label>
                                    <Input placeholder={rows.toString()} disabled={true} />
                                </Item>
                                <Item style={styles.label} disabled={true}>
                                    <Label style={styles.field}>{i18n.t("AddGrid.Columns")}:</Label>
                                    <Input placeholder={cols.toString()} disabled={true} />
                                </Item>
                                <Button title={i18n.t("AddGrid.Restore")} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.submitButton} onPress={() => reAdd()}/>
                                <Button title={i18n.t("AddGrid.Cancel")} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.cancelButton} onPress={() => setModal(false)}/>
                                <Spinner
                                    visible={spinner}
                                    textContent={i18n.t("AddGrid.Spinner")}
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