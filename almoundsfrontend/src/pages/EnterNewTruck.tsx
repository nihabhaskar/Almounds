import React, { useState } from 'react';
import { Form, Input, Item, Label, Button, ListItem, CheckBox, Body } from 'native-base';
import { View, Text, Alert, ScrollView } from 'react-native';
import { styles } from '../style/EnterNewTruckStyle';
import { Dropdown } from 'react-native-material-dropdown';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import api from '../conf';
import Header from '../components/Header';
import { useFocusEffect } from '@react-navigation/native';

export default function TruckInfo(props) {
    
    const [grower, setGrower] = useState('');
    const [almondType, setAlmondType] = useState('');
    const [field, setField] = useState('');
    const [handler, setHandler] = useState('');
    const [license, setLicense] = useState('');
    const [textWeight, setTextWeight] = useState('');
    const [outshell, setOutshell] = useState(true);
    const [inshell, setInshell] = useState(false);
    const [hullerTicket, setHullerTicket] = useState('');
    const [growerData, setGrowerData] = useState([]);
    const [fieldData, setFieldData] = useState([]);
    const [handlerData, setHandlerData] = useState([]);
    const [almondTypeData, setAlmondTypeData] = useState([]);
    const createAlert = (title: string, body: string) =>
    Alert.alert(
        title, 
        body,
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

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
                }
                setGrowerData(newGrowers.sort((a,b) => a.value.toString().toLowerCase().toString().localeCompare(b.value.toLowerCase().toString())))
                setFieldData(newFields.sort((a,b) => a.value.toString().toLowerCase().toString().localeCompare(b.value.toLowerCase().toString())));
                setHandlerData(newHandlers.sort((a,b) => a.value.toString().toLowerCase().toString().localeCompare(b.value.toLowerCase().toString())));
                setAlmondTypeData(newAlmonds.sort((a,b) => a.value.toString().toLowerCase().toString().localeCompare(b.value.toLowerCase().toString())));
            })
        }, [])
    );

    const onSubmit = () => {

        if (grower === "" || almondType === "" || field === "" || handler === "") {
            createAlert("Missing Selection", "Please select a grower, handler, almond type, and field.");
            return;
        }
        if (hullerTicket === "") {
            createAlert("Huller Ticket ID Missing", "Please enter a huller ticket ID.");
            return;
        }
        if (license === "") {
            createAlert("License Plate Missing", "Please enter a license plate.");
            return;
        }
        if(license.length < 2 || license.length > 8) {
            createAlert("License Plate Invalid", "Please enter a valid license plate.");
            return;
        }
        if (textWeight === "") {
            createAlert("Load Weight Missing", "Please enter an intital weight.");
            return;
        }
        else if (isNaN(parseFloat(textWeight))){
            createAlert("Weight is not a number", "The truck weight must be a number.");
            return;
        }
        props.navigation.navigate('Home Navigation');

        let apiBaseUrl: string = '/api/loads/createload';

        let payload : object = {
            "license_plate": license,
            "almond_type": almondType,
            "grower": grower,
            "field": field,
            "huller_ticket": hullerTicket,
            "initial_weight": parseFloat(textWeight),
            "inshell": inshell,
            "handler": handler
        };

        api.post(apiBaseUrl, payload)
            .then( function(response) {
                console.log("Load is created");
            })
            .catch(function(error) {
                console.log("Load not created");
            })

        setLicense('');
        setAlmondType('');
        setGrower('');
        setField('')
        setHullerTicket('');
        setTextWeight('');
        setInshell(false);
        setOutshell(false);
        setHandler('');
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
    const changeShell = (type) => {
        if (type === "outshell") {
            setInshell(false);
            setOutshell(true);
        } else {
            setOutshell(false);
            setInshell(true);
        }
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Enter New Truck" type="md-menu"/>
            <KeyboardAwareScrollView
                style={{ backgroundColor: '#ffffff' }}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container}
                scrollEnabled={true}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Enter New Truck Info</Label>
                    <ScrollView overScrollMode="never" bounces={false}>
                        <Dropdown style={styles.label2} overlayStyle={styles.overlay} labelTextStyle={styles.label2} itemTextStyle={styles.label2} label='Grower' data={growerData} onChangeText={(value) => setGrower(value)} />
                        <Dropdown style={styles.label2} overlayStyle={styles.overlay} labelTextStyle={styles.label2} itemTextStyle={styles.label2} label='Handler' data={handlerData} onChangeText={(value) => setHandler(value)} />
                        <Dropdown style={styles.label2} overlayStyle={styles.overlay} labelTextStyle={styles.label2} itemTextStyle={styles.label2} label='Almond Type' data={almondTypeData} onChangeText={(value) => setAlmondType(value)} />
                        <Dropdown style={styles.label2} overlayStyle={styles.overlay} labelTextStyle={styles.label2} itemTextStyle={styles.label2} label='Field' data={fieldData} onChangeText={(value) => setField(value)} />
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
                            <Input style={styles.text} placeholder="" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setHullerTicket(text)} />
                        </Item>
                        <Item style={styles.label1}>
                            <Label style={styles.field}>License Plate:</Label>
                            <Input style={styles.text} placeholder="" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLicense(text)} />
                        </Item>
                        <Item style={styles.label2}>
                            <Label style={styles.field}>Initial Weight (lbs.):</Label>
                            <Input style={styles.text} placeholder="" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTextWeight(text)} />
                        </Item>
                        <View style={styles.buttonRow}>
                            <Button style={styles.buttonCont} onPress={() => onSubmit()} >
                                <Text style={styles.button}>Submit</Text>
                            </Button>
                        </View>
                    </ScrollView>
                </Form>
            </KeyboardAwareScrollView>
        </View>
    );
}