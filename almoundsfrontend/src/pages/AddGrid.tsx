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
    const [rows, setRows] = useState('');
    const [cols, setCols] = useState('');

    // Error togglers
    const [missingRows, setMissingRows] = useState(false);
    const [missingCols, setMissingCols] = useState(false);
    const [missingName, setMissingName] = useState(false);
    const [errorRows, setErrorRows] = useState(false);
    const [errorCols, setErrorCols] = useState(false);
    const [bigCols, setBigCols] = useState(false);
    const [bigRows, setBigRows] = useState(false);
    const [rowString, setRowString] = useState("");
    const [colString, setColString] = useState("");
    const [nameString, setNameString] = useState("");

    const createAlert = () =>
    Alert.alert(
      "Grid already exists",
      "If you meant to edit this grid, select Edit Grid.",
      [
          // This should go to the grid page, not edit griddsssss
        { text: "Edit Grid", onPress: () => props.navigation.navigate('Edit Grid', {gridName: location}) }, { text: "Cancel", onPress: () => console.log("User cancelled creation of a duplicate grid") }
      ],
      { cancelable: false }
    );

    // Try to submit the information
    function onSubmitText() {
        let error = 0;
        if (location === '') {
            error = 1;
            setMissingName(true);
            setNameString('Please fill out this field in order to add a grid.');
        }
        if (rows === '') {
            error = 1;
            setMissingRows(true);
            setRowString('Please fill out this field in order to add a grid.');
        } else if (rows.indexOf(".") != -1){
            error = 1;
            setErrorRows(true);
            setRowString('Rows must be a whole number.');
        } else if (parseInt(rows, 10) > 50) {
            error = 1;
            setBigRows(true);
            setRowString('Rows cannot be greater than 50');
        }
        if (cols === '') {
            error = 1;
            setMissingCols(true);
            setColString('Please fill out this field in order to add a grid.');
        } else if (cols.indexOf(".") != -1) {
            error = 1;
            setErrorCols(true);
            setColString('Columns must be a whole number.');
        } else if (parseInt(cols, 10) > 26) {
            error = 1;
            setBigCols(true);
            setColString('Columns cannot be greater than 26');
        }

        // Set the modal if no errors occur
        if (error === 0) {
            setMissingCols(false);
            setMissingRows(false);
            setMissingName(false);
            setErrorRows(false);
            setErrorCols(false);
            gridExists()
        }  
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

                } else {
                    console.log("This grid already exists");
                    createAlert();
                }
            })
            .catch(function() {
                console.log("No grid with the same name, woohoo")
                props.navigation.navigate('Add Grid Details', {rows: parseInt(rows, 10), cols: parseInt(cols, 10), name: location})
            })
    }
    const enterName = (text: string) => {
        setLocation(text);
        setMissingName(false);
    }
    const enterRows = (text: string) => {
        setRows(text);
        setMissingRows(false);
        setErrorRows(false);
        setBigRows(false);
    }
    const enterCols = (text: string) => {
        setCols(text);
        setMissingCols(false);
        setErrorCols(false);
        setBigCols(false);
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
                            error={missingName}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => enterName(text)}/>
                        <HelperText
                            type="error"
                            visible={missingName}
                            style={styles.helper}
                            theme={theme}
                            >
                            {nameString}
                        </HelperText>
                        <TextInput
                            label='Number of Rows'
                            mode={'outlined'}
                            value={rows}
                            error={errorRows || missingRows || bigRows}
                            keyboardType={'numeric'}
                            returnKeyType="done"
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => enterRows(text)}/>
                        <HelperText
                            type="error"
                            visible={missingRows || errorRows || bigRows}
                            style={styles.helper}
                            theme={theme}
                            >
                            {rowString} 
                        </HelperText>
                        <TextInput
                            label='Number of Columns'
                            mode={'outlined'}
                            value={cols}
                            error={errorCols || missingCols || bigCols}
                            keyboardType={'decimal-pad'}
                            returnKeyType="done"
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => enterCols(text)}/>
                        <HelperText
                            type="error"
                            visible={missingCols || errorCols || bigCols}
                            style={styles.helper}
                            theme={theme}
                            >
                            <Text>{colString}</Text>
                        </HelperText>
                        <Button style={styles.addContainer} onPress={() => onSubmitText()} >
                            <Text style={styles.button}>Submit</Text>
                        </Button>
                    </Form>
                </KeyboardAwareScrollView>
            </View>
        );
    }
}