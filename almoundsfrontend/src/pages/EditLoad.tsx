import React, { useState } from 'react';
import { Form, Input, Item, Label, Button, ListItem, CheckBox, Body } from 'native-base';
import { View, Text, Alert, Modal, ScrollView, Dimensions, StyleSheet } from 'react-native';
import { Dropdown } from 'react-native-material-dropdown';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import api from '../conf';
import Header from '../components/Header';
import { useFocusEffect } from '@react-navigation/native';
import Spinner from 'react-native-loading-spinner-overlay';
import { TextInput, DefaultTheme, HelperText } from 'react-native-paper';
import { showMessage, hideMessage } from "react-native-flash-message";

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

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

const styles = StyleSheet.create({
    button: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
    },
    container2: {
        marginTop: '15%',
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        paddingBottom: '20%',
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        paddingBottom: '20%',
    },
    form: {
        backgroundColor: "#fff",
        position: 'absolute',
        paddingTop: '15%',
        width: "90%",
    },
    input: {
        alignSelf: 'flex-end',
        justifyContent: 'center',
        width: "100%",
        backgroundColor: "#FFFFFF",
        flex: 1,
        marginTop: 0.0075 * height,
    },
    text2: {
        fontFamily: 'Quicksand-Medium',
        color: '#adaaaa',
    },
    helper: {
        alignSelf: 'flex-end',
        justifyContent: 'center',
        width: "100%",
        backgroundColor: "#FFFFFF",
        flex: 1,
    },
    text: {
        fontFamily: 'Quicksand-Medium',
    },
    titleLabel: {
        alignSelf: 'center',
        fontSize: 0.13 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        paddingBottom: 0.01 * height,
    },
    addContainer: {
        width: "80%",
        height: "8%",
        backgroundColor: "#24E03A",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
    },
    addContainer2: {
        width: "80%",
        height: "8%",
        backgroundColor: "#24E03A",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginTop: .02 * height,
    },
    addCancel: {
        width: "80%",
        height: "8%",
        backgroundColor: "#E03024",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginTop: .02 * height,
    },
    outer: {
        flexDirection: 'row',
    },
    pane: {
        width: '50%',
    },
    language: {
        paddingLeft: 0.04 * width,
        fontFamily: 'Quicksand-Medium',
        color: '#adaaaa',
    },
    language2: {
        paddingLeft: 0.04 * width,
        fontFamily: 'Quicksand-Medium',
    },
    label2: {
        alignSelf: 'center',
        width: "104%",
        fontFamily: "Quicksand-Bold",
      },
      spinnerTextStyle: {
        color: '#FFF'
      },
  });

export default function EditLoad(props) { 

    const [grower, setGrower] = useState(props.route.params.loadToEdit.grower);
    const [almondType, setAlmondType] = useState(props.route.params.loadToEdit.almond_type);
    const [field, setField] = useState(props.route.params.loadToEdit.field);
    const [handler, setHandler] = useState(props.route.params.loadToEdit.handler);
    const [license, setLicense] = useState(props.route.params.loadToEdit.license_plate);
    const [textInitialWeight, setTextInitialWeight] = useState(props.route.params.loadToEdit.initial_weight.toString());
    const [textFinalWeight, setTextFinalWeight] = useState(props.route.params.loadToEdit.final_weight.toString());
    const [inshell, setInshell] = useState(props.route.params.loadToEdit.inshell);
    const [outshell, setOutshell] = useState(!inshell);
    const [hullerTicket, setHullerTicket] = useState(props.route.params.loadToEdit.huller_ticket);
    const [growerData, setGrowerData] = useState([]);
    const [fieldData, setFieldData] = useState([]);
    const [handlerData, setHandlerData] = useState([]);
    const [almondTypeData, setAlmondTypeData] = useState([]);
    const [showModal, setModal] = useState(false);
    const [IDS, setIDS] = useState([]);
    const [spinner, setSpinner] = useState(false);
    let originalTICKET = props.route.params.loadToEdit.huller_ticket;
    let originalGrower = props.route.params.loadToEdit.grower;
    let originalField = props.route.params.loadToEdit.field;
    let originalAlmond = props.route.params.loadToEdit.almond_type;
    let shell = "";
    if(inshell) {
        shell = "Inshell";
    }
    else {
        shell = "Outshell";
    }

    useFocusEffect(
        React.useCallback(() => {
            let apiBaseUrl: string = '/api/loads/getallloads';
            let newGrowers = [];
            let growing = [];
            let newFields = [];
            let fielding = [];
            let newHandlers = [];
            let handling = [];
            let newAlmonds = [];
            let almonding = [];
            let hullerIDS = [];
            api.get(apiBaseUrl)
            .then(
            function(response) {
                for (var i = 0; i < response.data.loads.length; i++) {
                    if(!(growing.includes(response.data.loads[i].grower))) {
                        newGrowers.push({value: response.data.loads[i].grower});
                        growing.push(response.data.loads[i].grower);
                    }
                    if(!(fielding.includes(response.data.loads[i].field))) {
                        newFields.push({value: response.data.loads[i].field});
                        fielding.push(response.data.loads[i].field);
                    }
                    if(!(handling.includes(response.data.loads[i].handler))) {
                        newHandlers.push({value: response.data.loads[i].handler});
                        handling.push(response.data.loads[i].handler);
                    }
                    if(!(almonding.includes(response.data.loads[i].almond_type))) {
                        newAlmonds.push({value: response.data.loads[i].almond_type});
                        almonding.push(response.data.loads[i].almond_type);
                    }
                    hullerIDS.push(response.data.loads[i].huller_ticket);
                }
                setGrowerData(newGrowers.sort((a,b) => a.value.toString().toLowerCase().toString().localeCompare(b.value.toLowerCase().toString())))
                setFieldData(newFields.sort((a,b) => a.value.toString().toLowerCase().toString().localeCompare(b.value.toLowerCase().toString())));
                setHandlerData(newHandlers.sort((a,b) => a.value.toString().toLowerCase().toString().localeCompare(b.value.toLowerCase().toString())));
                setAlmondTypeData(newAlmonds.sort((a,b) => a.value.toString().toLowerCase().toString().localeCompare(b.value.toLowerCase().toString())));
                setIDS(hullerIDS);
            })
        }, [])
    );

    const createAlert = (title: string, body: string) =>
    Alert.alert(
        title, 
        body,
      [
        { text: "Okay.", onPress: () => alerted() }
      ],
      { cancelable: false }
    );

    const understandAlert = (title: string, body: string) =>
    Alert.alert(
        title, 
        body,
      [
        { text: "I understand.", onPress: () => underAlerted() }
      ],
      { cancelable: false }
    );

    const alerted = () => {
        console.log("OK Pressed");
        setModal(false);
    }

    const underAlerted = () => {
        console.log("I UNDERSTAND Pressed");
        setModal(true);
    }

    const onUpdate  = () => {
        if (grower === "" || almondType === "" || field === "" || handler === "") {
            createAlert("Missing Selection", "Please select a grower, handler, variety, and field.");
            return;
        }
        if (hullerTicket === "") {
            createAlert("Huller Ticket ID Missing", "Please enter a huller ticket ID.");
            return;
        }
        for (var i = 0; i < IDS.length; i++) {
            if(IDS[i] === hullerTicket && hullerTicket != originalTICKET) {
                createAlert("Huller Ticket ID Already Exists", "Please enter a different huller ticket ID.");
                return;
            }
        }
        if (license === "") {
            createAlert("License Plate Missing", "Please enter a license plate.");
            return;
        }
        if(license.length < 2 || license.length > 9) {
            createAlert("License Plate Invalid", "Please make sure to enter a valid license plate.");
            return;
        }

        if (textInitialWeight === "") {
            createAlert("Load Initial Weight Missing", "Please enter the intitial weight.");
            return;
        }
        else if (isNaN(parseInt(textInitialWeight, 10))){
                createAlert("Weight is not a number", "The truck weight must be a number.");
                return;
        }
        if (textFinalWeight === "") {
            createAlert("Load Final Weight Missing", "Please enter the final weight.");
            return;
        }
        else if (isNaN(parseInt(textFinalWeight, 10))){
            createAlert("Weight is not a number", "The truck weight must be a number.");
            return;
        }
        if(parseInt(textFinalWeight, 10) > parseInt(textInitialWeight, 10)) {
            createAlert("Final Weight > Initital Weight", "The final weight of a truck should be less than the initital weight.");
            return;
        }
        if(props.route.params.loadToEdit.is_dropped_off) {
            if(grower != originalGrower) {
                understandAlert("Mixing Growers", "You are attempting to change the grower for a load that has been dropped off. This may affect an exisiting stockpile.");
                return;
            }
            if(almondType != originalAlmond) {
                understandAlert("Mixing Varieties", "You are attempting to change the variety for a load that has been dropped off. This may affect an exisiting stockpile by mixing variety.");
                return;
            }
            if(field != originalField) {
                createAlert("Load Already Dropped Off", "The field cannot be changed for a load that has been dropped off.");
                setField(originalField);
                return;
            }
        }

        setModal(true);
    }


    async function update_load () {
        setSpinner(true);
        let apiBaseUrl: string = '/api/loads/updateload';

        let payload : object = {
            "license_plate": license,
            "almond_type": almondType,
            "grower": grower,
            "field": field,
            "huller_ticket": hullerTicket,
            "initial_weight": parseFloat(textInitialWeight),
            "final_weight": parseFloat(textFinalWeight),
            "is_dropped_off": props.route.params.loadToEdit.is_dropped_off,
            "inshell": inshell,
            "handler": handler,
            "user_id": props.route.params.loadToEdit.assigned_to,
            "load_id": props.route.params.loadToEdit.loadinfo_id,
            "cell_id": props.route.params.loadToEdit.cell,
        };

        await api.put(apiBaseUrl, payload)
            .then( function(response) {
                console.log("Load is updated.");
            })
            .catch(function(error) {
                console.log("Load was not updated.");
                
            })

        setLicense('');
        setAlmondType('');
        setGrower('');
        setField('')
        setHullerTicket('');
        setTextInitialWeight('');
        setTextFinalWeight('');
        setInshell(false);
        setOutshell(false);
        setHandler('');

        setSpinner(false);
        setModal(false);

        if(props.route.params.loadToEdit.is_dropped_off) {
            showMessage({
                message: "Update Success!",
                description: "The finalized load has been updated.",
                type: "success"
            });
            props.navigation.navigate('Edit Prior Loads');
        }
        else {
            showMessage({
                message: "Update Success!",
                description: "The unassgined load has been updated.",
                type: "success"
            });
            props.navigation.navigate('Edit Current Loads');
        }

    }

    const changeShell = (type) => {
        if (type === "outshell") {
            shell = "Outshell";
            setInshell(false);
            setOutshell(true);
        } else {
            setOutshell(false);
            setInshell(true);
            shell = "Inshell"
        }
    }

    function hasErrors(field: string) {
        return field==""
    }

    if(props.route.params.loadToEdit.is_dropped_off) {
        return (
            <View style={{flex: 1}}>
            <Header {...props} name="Edit Finalized Load" type="md-arrow-round-back"/>
            <KeyboardAwareScrollView
                style={{ backgroundColor: '#ffffff' }}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container}
                scrollEnabled={true}>
                <Form style={styles.form}>
                        <Item style={styles.input} disabled={true}>
                            <Label style={styles.text2}>Grower:</Label>
                            <Input style={styles.text2} value={grower} disabled={true} />
                        </Item>
                        <Item style={styles.input} disabled={true}>
                            <Label style={styles.text2}>Handler:</Label>
                            <Input style={styles.text2} value={handler} disabled={true} />
                        </Item>
                        <Item style={styles.input} disabled={true}>
                            <Label style={styles.text2}>Variety:</Label>
                            <Input style={styles.text2} value={almondType} disabled={true} />
                        </Item>
                        <Item style={styles.input} disabled={true}>
                            <Label style={styles.text2}>Field:</Label>
                            <Input style={styles.text2} value={field} disabled={true} />
                        </Item>
                        <Item style={styles.input} disabled={true}>
                            <Label style={styles.text2}>Shell Type:</Label>
                            <Input style={styles.text2} value={shell} disabled={true} />
                        </Item>
                        <Item style={styles.input} disabled={true}>
                            <Label style={styles.text2}>Initial weight (lbs.):</Label>
                            <Input style={styles.text2} value={textInitialWeight} disabled={true} />
                        </Item>
                        <View style={styles.outer}>
                            <View style={styles.pane}>
                                <ListItem>
                                <CheckBox disabled={true} checked={outshell} onPress={() => changeShell("outshell")} color="#D3D3D3"/>
                                    <Body>
                                        <Label style={styles.language}>Outshell</Label>
                                    </Body>
                                </ListItem>
                                </View>
                                <View style={styles.pane}>
                                <ListItem>
                                    <CheckBox disabled={true} checked={inshell} onPress={() => changeShell("inshell")} color="#D3D3D3"/>
                                    <Body>
                                        <Label style={styles.language}>Inshell</Label>
                                    </Body>
                                </ListItem>
                            </View>
                        </View>
                        <TextInput
                            label="Huller Ticket"
                            value={hullerTicket}
                            error={hasErrors(hullerTicket)}
                            mode={'outlined'}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => setHullerTicket(text)}/>
                        <HelperText
                            type="error"
                            visible={hasErrors(hullerTicket)}
                            style={styles.helper}
                            theme={theme}>
                            Huller ticket field cannot be blank.
                        </HelperText>
                        <TextInput
                            label="License Plate"
                            value={license}
                            error={hasErrors(license)}
                            mode={'outlined'}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => setLicense(text)}/>
                        <HelperText
                            type="error"
                            visible={hasErrors(license)}
                            style={styles.helper}
                            theme={theme}>
                            License Plate field cannot be blank.
                        </HelperText>
                        <TextInput
                            label="Final Weight (lbs.)"
                            value={textFinalWeight}
                            error={hasErrors(textFinalWeight)}
                            mode={'outlined'}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => setTextFinalWeight(text)}/>
                        <HelperText
                            type="error"
                            visible={hasErrors(textFinalWeight)}
                            style={styles.helper}
                            theme={theme}>
                            Initial Weight field cannot be blank.
                        </HelperText>
                        <Button style={styles.addContainer} onPress={() => onUpdate()} >
                            <Text style={styles.button}>Update Finalized Load</Text>
                        </Button>
                </Form>
                <View style={styles.container}>
                <Modal visible={showModal}>
                        <Spinner
                            visible={spinner}
                            textContent={'Updating...'}
                            textStyle={styles.spinnerTextStyle}
                        />
                        <View style={{flex: 1}}>
                            <View style={styles.container2}>
                                <Form style={styles.form}>
                                        <Label style={styles.titleLabel}>Confirm Load</Label>
                                        <Item style={styles.input} disabled={true}>
                                            <Label style={styles.text}>Grower:</Label>
                                            <Input placeholder={grower} disabled={true} />
                                        </Item>
                                        <Item style={styles.input} disabled={true}>
                                            <Label style={styles.text}>Handler:</Label>
                                            <Input placeholder={handler} disabled={true} />
                                        </Item>
                                        <Item style={styles.input} disabled={true}>
                                            <Label style={styles.text}>Variety:</Label>
                                            <Input placeholder={almondType} disabled={true} />
                                        </Item>
                                        <Item style={styles.input} disabled={true}>
                                            <Label style={styles.text}>Field:</Label>
                                            <Input placeholder={field} disabled={true} />
                                        </Item>
                                        <Item style={styles.input} disabled={true}>
                                            <Label style={styles.text}>Shell Type:</Label>
                                            <Input  placeholder={shell} disabled={true} />
                                        </Item>
                                        <Item style={styles.input} disabled={true}>
                                            <Label style={styles.text}>Huller Ticket:</Label>
                                            <Input  placeholder={hullerTicket} disabled={true} />
                                        </Item>
                                        <Item style={styles.input} disabled={true}>
                                            <Label style={styles.text}>License Plate:</Label>
                                            <Input  placeholder={license} disabled={true} />
                                        </Item>
                                        <Item style={styles.input} disabled={true}>
                                            <Label style={styles.text}>Initital Weight:</Label>
                                            <Input  placeholder={textInitialWeight} disabled={true} />
                                        </Item>
                                        <Item style={styles.input} disabled={true}>
                                            <Label style={styles.text}>Final Weight:</Label>
                                            <Input  placeholder={textFinalWeight} disabled={true} />
                                        </Item>
                                        <Button style={styles.addContainer2} onPress={() => update_load()} >
                                            <Text style={styles.button}>Update Finalized Load</Text>
                                        </Button>
                                        <Button style={styles.addCancel} onPress={() => setModal(false)} >
                                            <Text style={styles.button}>Cancel</Text>
                                        </Button>
                                </Form>
                            </View>
                        </View>
                    </Modal>
                    </View>
            </KeyboardAwareScrollView>
        </View>
        );
    }
    else {
        return (
            <View style={{flex: 1}}>
            <Header {...props} name="Edit Unassigned Load" type="md-arrow-round-back"/>
            <KeyboardAwareScrollView
                style={{ backgroundColor: '#ffffff' }}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container}
                scrollEnabled={true}>
                <Form style={styles.form}>
                        <Dropdown style={styles.label2} labelTextStyle={styles.text} itemTextStyle={styles.text} label='Grower' value={grower} data={growerData} onChangeText={(value) => setGrower(value)} />
                        <Dropdown style={styles.label2} labelTextStyle={styles.text} itemTextStyle={styles.text} label='Handler' value={handler} data={handlerData} onChangeText={(value) => setHandler(value)} />
                        <Dropdown style={styles.label2} labelTextStyle={styles.text} itemTextStyle={styles.text} label='Variety' value={almondType} data={almondTypeData} onChangeText={(value) => setAlmondType(value)} />
                        <Dropdown style={styles.label2} labelTextStyle={styles.text} itemTextStyle={styles.text} label='Field' value={field} data={fieldData} onChangeText={(value) => setField(value)} />
                        <View style={styles.outer}>
                            <View style={styles.pane}>
                            <ListItem>
                            <CheckBox checked={outshell} onPress={() => changeShell("outshell")} color="#00BFFF"/>
                                <Body>
                                    <Label style={styles.language}>Outshell</Label>
                                </Body>
                            </ListItem>
                            </View>
                            <View style={styles.pane}>
                            <ListItem>
                                <CheckBox checked={inshell} onPress={() => changeShell("inshell")} color="#00BFFF"/>
                                <Body>
                                    <Label style={styles.language}>Inshell</Label>
                                </Body>
                            </ListItem>
                            </View>
                        </View>
                        <TextInput
                            label="Huller Ticket"
                            value={hullerTicket}
                            error={hasErrors(hullerTicket)}
                            mode={'outlined'}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => setHullerTicket(text)}/>
                        <HelperText
                            type="error"
                            visible={hasErrors(hullerTicket)}
                            style={styles.helper}
                            theme={theme}>
                            Huller ticket field cannot be blank.
                        </HelperText>
                        <TextInput
                            label="License Plate"
                            value={license}
                            error={hasErrors(license)}
                            mode={'outlined'}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => setLicense(text)}/>
                        <HelperText
                            type="error"
                            visible={hasErrors(license)}
                            style={styles.helper}
                            theme={theme}>
                            License Plate field cannot be blank.
                        </HelperText>
                        <TextInput
                            label="Initial Weight (lbs.)"
                            value={textInitialWeight}
                            error={hasErrors(textInitialWeight)}
                            mode={'outlined'}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => setTextInitialWeight(text)}/>
                        <HelperText
                            type="error"
                            visible={hasErrors(textInitialWeight)}
                            style={styles.helper}
                            theme={theme}>
                            Initial Weight field cannot be blank.
                        </HelperText>
                        <Button style={styles.addContainer} onPress={() => onUpdate()} >
                            <Text style={styles.button}>Update Unassigned Load</Text>
                        </Button>
                        <Modal visible={showModal}>
                        <Spinner
                            visible={spinner}
                            textContent={'Updating...'}
                            textStyle={styles.spinnerTextStyle}
                        />
                        <View style={{flex: 1}}>
                            <View style={styles.container2}>
                                <Form style={styles.form}>
                                        <Label style={styles.titleLabel}>Confirm Load</Label>
                                        <Item style={styles.input} disabled={true}>
                                            <Label style={styles.text}>Grower:</Label>
                                            <Input placeholder={grower} disabled={true} />
                                        </Item>
                                        <Item style={styles.input} disabled={true}>
                                            <Label style={styles.text}>Handler:</Label>
                                            <Input placeholder={handler} disabled={true} />
                                        </Item>
                                        <Item style={styles.input} disabled={true}>
                                            <Label style={styles.text}>Variety:</Label>
                                            <Input placeholder={almondType} disabled={true} />
                                        </Item>
                                        <Item style={styles.input} disabled={true}>
                                            <Label style={styles.text}>Field:</Label>
                                            <Input placeholder={field} disabled={true} />
                                        </Item>
                                        <Item style={styles.input} disabled={true}>
                                            <Label style={styles.text}>Shell Type:</Label>
                                            <Input  placeholder={shell} disabled={true} />
                                        </Item>
                                        <Item style={styles.input} disabled={true}>
                                            <Label style={styles.text}>Huller Ticket:</Label>
                                            <Input  placeholder={hullerTicket} disabled={true} />
                                        </Item>
                                        <Item style={styles.input} disabled={true}>
                                            <Label style={styles.text}>License Plate:</Label>
                                            <Input  placeholder={license} disabled={true} />
                                        </Item>
                                        <Item style={styles.input} disabled={true}>
                                            <Label style={styles.text}>Initital Weight:</Label>
                                            <Input placeholder={textInitialWeight} disabled={true} />
                                        </Item>
                                        <Button style={styles.addContainer2} onPress={() => update_load()} >
                                            <Text style={styles.button}>Update Unassigned Load</Text>
                                        </Button>
                                        <Button style={styles.addCancel} onPress={() => setModal(false)} >
                                            <Text style={styles.button}>Cancel</Text>
                                        </Button>
                                </Form>
                            </View>
                        </View>
                    </Modal>
                </Form>
            </KeyboardAwareScrollView>
        </View>
        );
    }
};