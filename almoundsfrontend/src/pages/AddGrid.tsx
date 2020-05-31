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
    buttonText: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
    },
    form: {
        backgroundColor: "#fff",
        position: 'absolute',
        paddingTop: '20%',
        width: "90%",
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
        width: "80%",
        height: "13%",
        backgroundColor: "#24E056",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginTop: .03 * height,
    },
    disabledContainer: {
        width: "80%",
        height: "13%",
        backgroundColor: "#B3B3B3",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginTop: .03 * height,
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

export default function AddGrid(props) {
    const [isLoaded] = useFonts(customFonts);
    const [location, setLocation] = useState('');
    const [rows, setRows] = useState('');
    const [cols, setCols] = useState('');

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
            if (isNaN(parseInt(field, 10))) {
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
            if (isNaN(parseInt(field, 10))) {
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
    function hasErrorLocation(field: string) {
        if (firstName) {
            return false;
        } else {
            if (field=="") {
                nameString="This is a required field.";
                return true;
            }
            return false;
        }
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
                            mode={'outlined'}
                            value={location}
                            error={hasErrorLocation(location)}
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
                            label='Number of Rows'
                            mode={'outlined'}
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
                        <Button style={(nothingChanged || hasErrorRows(rows) || hasErrorCols(cols) || hasErrorLocation(location) || firstRows || firstCols || firstName) ? styles.disabledContainer : styles.submitContainer} disabled={nothingChanged || hasErrorRows(rows) || hasErrorCols(cols) || hasErrorLocation(location) || firstRows || firstCols || firstName} onPress={() => gridExists()} >
                            <Text style={styles.buttonText}>Submit</Text>
                        </Button>
                    </Form>
                </KeyboardAwareScrollView>
            </View>
        );
    }
}