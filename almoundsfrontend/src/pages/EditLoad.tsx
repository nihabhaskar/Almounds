import React, { useState } from 'react';
import { Form, Input, Item, Label, Button, ListItem, CheckBox, Body } from 'native-base';
import { View, Text, Alert, Modal, ScrollView } from 'react-native';
import { styles } from '../style/EditLoadStyle';
import { Dropdown } from 'react-native-material-dropdown';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import api from '../conf';
import Header from '../components/Header';
import { useFocusEffect } from '@react-navigation/native';
import { showMessage, hideMessage } from "react-native-flash-message";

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
    let originalTICKET = props.route.params.loadToEdit.huller_ticket;
    let originalGrower = props.route.params.loadToEdit.grower;
    let originalField = props.route.params.loadToEdit.field;
    let originalAlmond = props.route.params.loadToEdit.almond_type;
    let growerNot = false;
    let almondNot = false;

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
            createAlert("Missing Selection", "Please select a grower, handler, almond type, and field.");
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
                understandAlert("Mixing Almonds", "You are attempting to change the almond type for a load that has been dropped off. This may affect an exisiting stockpile by mixing almond type.");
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
        setModal(false);
        let apiBaseUrl: string = '/api/loads/updateload';
        Alert.alert("Updating", "Please Wait.");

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

        if(props.route.params.loadToEdit.is_dropped_off) {
            props.navigation.navigate('Edit Prior Loads');
        }
        else {
            props.navigation.navigate('Edit Current Loads');
        }

    }

    const changeShell = (type) => {
        if (type === "outshell") {
            setInshell(false);
            setOutshell(true);
        } else {
            setOutshell(false);
            setInshell(true);
        }
    }

    if(props.route.params.loadToEdit.is_dropped_off) {
        return (
            <View style={{flex: 1}}>
            <Header {...props} name="Edit Load" type="md-arrow-round-back"/>
            <KeyboardAwareScrollView
                style={{ backgroundColor: '#ffffff' }}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container}
                scrollEnabled={true}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Edit Load</Label>
                    <ScrollView overScrollMode="never" bounces={false}>
                        <Dropdown disabled={true} style={styles.label2} overlayStyle={styles.overlay} labelTextStyle={styles.label2} itemTextStyle={styles.label2} value={grower} label='Grower' data={growerData} onChangeText={(value) => setGrower(value)} />
                        <Dropdown disabled={true} style={styles.label2} overlayStyle={styles.overlay} labelTextStyle={styles.label2} itemTextStyle={styles.label2} value={handler} label='Handler' data={handlerData} onChangeText={(value) => setHandler(value)} />
                        <Dropdown disabled={true} style={styles.label2} overlayStyle={styles.overlay} labelTextStyle={styles.label2} itemTextStyle={styles.label2} value={almondType} label='Almond Type' data={almondTypeData} onChangeText={(value) => setAlmondType(value)} />
                        <Dropdown disabled={true} style={styles.label2} overlayStyle={styles.overlay} labelTextStyle={styles.label2} itemTextStyle={styles.label2} value={field} label='Field' data={fieldData} onChangeText={(value) => setField(value)} />
                        <View style={styles.outer}>
                            <View style={styles.pane}>
                            <ListItem>
                            <CheckBox disabled={true} checked={outshell} onPress={() => changeShell("outshell")} color="#00BFFF"/>
                                <Body>
                                    <Label style={styles.language}>Outshell</Label>
                                </Body>
                            </ListItem>
                            </View>
                            <View style={styles.pane}>
                            <ListItem>
                                <CheckBox disabled={true} checked={inshell} onPress={() => changeShell("inshell")} color="#00BFFF"/>
                                <Body>
                                    <Label style={styles.language}>Inshell</Label>
                                </Body>
                            </ListItem>
                            </View>
                        </View>
                        <Item style={styles.label1}>
                            <Label style={styles.field}>Huller ID:</Label>
                            <Input style={styles.text} value={hullerTicket} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setHullerTicket(text)} />
                        </Item>
                        <Item style={styles.label1}>
                            <Label style={styles.field}>License Plate:</Label>
                            <Input style={styles.text} value={license} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLicense(text)} />
                        </Item>
                        <Item style={styles.label2}>
                            <Label style={styles.field2}>Initial Weight (lbs.):</Label>
                            <Input disabled={true} style={styles.text2} value={textInitialWeight} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTextInitialWeight(text)} />
                        </Item>
                        <Item style={styles.label2}>
                            <Label style={styles.field}>Final Weight (lbs.):</Label>
                            <Input style={styles.text} value={textFinalWeight} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTextFinalWeight(text)} />
                        </Item>
                        <View style={styles.buttonRow}>
                            <Button style={styles.buttonCont} onPress={() => onUpdate()} >
                                <Text style={styles.button}>Update</Text>
                            </Button>
                        </View>
                    </ScrollView>
                </Form>
                <View style={styles.container}>
                        <Modal visible={showModal}>
                            <View style={{flex: 1}}>
                                <Header {...props} name="Edit Load" type="md-arrow-round-back"/>
                                <View style={styles.container}>
                                    <Form style={styles.form}>
                                            <Label style={styles.modalLabel}>Confirm New Info</Label>
                                            <Text style={styles.modalText}>Grower: <Text style={styles.text}>{grower}</Text></Text>
                                            <Text style={styles.modalText}>Handler: <Text style={styles.text}>{handler}</Text></Text>
                                            <Text style={styles.modalText}>Almond Type: <Text style={styles.text}>{almondType}</Text></Text>
                                            <Text style={styles.modalText}>Field: <Text style={styles.text}>{field}</Text></Text>
                                            <Text style={styles.modalText}>Huller ID: <Text style={styles.text}>{hullerTicket}</Text></Text>
                                            <Text style={styles.modalText}>License: <Text style={styles.text}>{license}</Text></Text>
                                            <Text style={styles.modalText}>Initial Weight (lbs.): <Text style={styles.text}>{textInitialWeight}</Text></Text>
                                            <Text style={styles.modalText}>Final Weight (lbs.): <Text style={styles.text}>{textFinalWeight}</Text></Text>
                                            <Button style={styles.buttonCont} onPress={() => update_load()} >
                                                <Text style={styles.button}>Update</Text>
                                            </Button>
                                            <Text></Text>
                                            <Button style={styles.buttonCont} onPress={() => setModal(false)} >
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
            <Header {...props} name="Edit Load" type="md-arrow-round-back"/>
            <KeyboardAwareScrollView
                style={{ backgroundColor: '#ffffff' }}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container}
                scrollEnabled={true}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Edit Load</Label>
                    <ScrollView overScrollMode="never" bounces={false}>
                        <Dropdown style={styles.label2} overlayStyle={styles.overlay} labelTextStyle={styles.label2} itemTextStyle={styles.label2} value={grower} label='Grower' data={growerData} onChangeText={(value) => setGrower(value)} />
                        <Dropdown style={styles.label2} overlayStyle={styles.overlay} labelTextStyle={styles.label2} itemTextStyle={styles.label2} value={handler} label='Handler' data={handlerData} onChangeText={(value) => setHandler(value)} />
                        <Dropdown style={styles.label2} overlayStyle={styles.overlay} labelTextStyle={styles.label2} itemTextStyle={styles.label2} value={almondType} label='Almond Type' data={almondTypeData} onChangeText={(value) => setAlmondType(value)} />
                        <Dropdown style={styles.label2} overlayStyle={styles.overlay} labelTextStyle={styles.label2} itemTextStyle={styles.label2} value={field} label='Field' data={fieldData} onChangeText={(value) => setField(value)} />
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
                        <Item style={styles.label1}>
                            <Label style={styles.field}>Huller ID:</Label>
                            <Input style={styles.text} value={hullerTicket} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setHullerTicket(text)} />
                        </Item>
                        <Item style={styles.label1}>
                            <Label style={styles.field}>License Plate:</Label>
                            <Input style={styles.text} value={license} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLicense(text)} />
                        </Item>
                        <Item style={styles.label2}>
                            <Label style={styles.field}>Initial Weight (lbs.):</Label>
                            <Input style={styles.text} value={textInitialWeight} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTextInitialWeight(text)} />
                        </Item>
                        <View style={styles.buttonRow}>
                            <Button style={styles.buttonCont} onPress={() => onUpdate()} >
                                <Text style={styles.button}>Update</Text>
                            </Button>
                        </View>
                    </ScrollView>
                </Form>
                <View style={styles.container}>
                        <Modal visible={showModal}>
                            <View style={{flex: 1}}>
                                <Header {...props} name="Edit Load" type="md-arrow-round-back"/>
                                <View style={styles.container}>
                                    <Form style={styles.form}>
                                            <Label style={styles.modalLabel}>Confirm New Info</Label>
                                            <Text style={styles.modalText}>Grower: <Text style={styles.text}>{grower}</Text></Text>
                                            <Text style={styles.modalText}>Handler: <Text style={styles.text}>{handler}</Text></Text>
                                            <Text style={styles.modalText}>Almond Type: <Text style={styles.text}>{almondType}</Text></Text>
                                            <Text style={styles.modalText}>Field: <Text style={styles.text}>{field}</Text></Text>
                                            <Text style={styles.modalText}>Huller ID: <Text style={styles.text}>{hullerTicket}</Text></Text>
                                            <Text style={styles.modalText}>License: <Text style={styles.text}>{license}</Text></Text>
                                            <Text style={styles.modalText}>Initial Weight (lbs.): <Text style={styles.text}>{textInitialWeight}</Text></Text>
                                            <Button style={styles.buttonCont} onPress={() => update_load()} >
                                                <Text style={styles.button}>Update</Text>
                                            </Button>
                                            <Text></Text>
                                            <Button style={styles.buttonCont} onPress={() => setModal(false)} >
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
};