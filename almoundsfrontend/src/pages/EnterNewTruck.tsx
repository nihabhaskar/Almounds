import React, {useState, useEffect} from 'react';
import { Form, Input, Item, Label, Button, ListItem, CheckBox, Body } from 'native-base';
import { View, Text, Alert, ScrollView } from 'react-native';
import { styles } from '../style/EnterNewTruckStyle';
import { Dropdown } from 'react-native-material-dropdown';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import api from '../conf';
import Header from '../components/Header';

export default function TruckInfo(props) {
    
    const [grower, setGrower] = useState('');
    const [almondType, setAlmondType] = useState('');
    const [field, setField] = useState('');
    const [handler, setHandler] = useState('');
    const [license, setLicense] = useState('');
    const [weight, setWeight] = useState(0);
    const [textWeight, setTextWeight] = useState('');
    const [outshell, setOutshell] = useState(true);
    const [inshell, setInshell] = useState(false);
    const [hullerTicket, setHullerTicket] = useState('');

    const createAlert = (title: string, body: string) =>
    Alert.alert(
        title, 
        body,
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

    React.useEffect(() => {
        let apiBaseUrl: string = '/api/loads/getallloads';
        api.get(apiBaseUrl)
        .then(
            function(response) {
               // setAllUsers(response.data.users.filter(user => user.first_name != currentUser.first_name));
                //setPartialUsers(response.data.users.filter(user => user.first_name != currentUser.first_name));
            }
        )
    }, [])

    /* TODO: calculate array values using queries to 
     * complete functionality */
    let growerData = [{
        value: 'Simonne',
        }, {
        value: 'Nick',
        }, {
        value: 'Nandini',
        }];

    let almondTypeData = [{
        value: 'Marcona',
        }, {
        value: 'Casa Nova',
        }, {
        value: 'Verdal',
        }];

    let fieldData = [{
        value: 'North',
        }, {
        value: 'South',
        }, {
        value: 'Haupt',
        }];

    let handlerData = [{
        value: 'Blue Diamond',
        }, {
        value: 'Applebees',
        }, {
        value: 'My One Friend',
        }];

    const onSubmit = () => {

        if (grower === "" || almondType === "" || field === "" || handler === "") {
            createAlert("Missing Selection", "Please make sure to select a grower, handler, almond type, and field!");
            return;
        }
        if (license === "") {
            createAlert("License Plate Missing", "You can't enter a truck without a license plate!");
            return;
        }
        if(license.length < 2 || license.length > 7) {
            createAlert("License Plate Invalid", "Please make sure to enter a valid license plate!");
            return;
        }
        if (textWeight === "") {
            createAlert("Load Weight Missing", "You can't enter a truck without it's weight!");
            return;
        }
        else {
            if (isNaN(parseInt(textWeight, 10))){
                createAlert("Weight is not a number", "The truck weight must be a number!");
                return;
            } else {
                setWeight(parseInt(textWeight, 10));
            }
        }
        props.navigation.navigate('Home Navigation');

        let apiBaseUrl: string = '/api/loads/createload';

        let payload : object = {
            "license_plate": license,
            "almond_type": almondType,
            "grower": grower,
            "field": field,
            "huller_ticket": hullerTicket,
            "initial_weight": weight,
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
        setWeight(0);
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

    // TODO: add scrolling and marginTop: 15% back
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
                        <Input style={styles.text} placeholder="2-7 characters long" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLicense(text)} />
                    </Item>
                    <Item style={styles.label2}>
                        <Label style={styles.field}>Weight:</Label>
                        <Input style={styles.text} placeholder="lbs" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTextWeight(text)} />
                    </Item>
                    <View style={styles.buttonRow}>
                        <Button style={styles.buttonCont} onPress={() => onSubmit()} >
                            <Text style={styles.button}>Submit</Text>
                        </Button>
                    </View>
                </Form>
            </KeyboardAwareScrollView>
        </View>
    );
}