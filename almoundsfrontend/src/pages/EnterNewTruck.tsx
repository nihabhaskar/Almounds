import React, {useState, useEffect} from 'react';
import { Form, Input, Item, Label, Button, ListItem, CheckBox, Body } from 'native-base';
import { View, Text, Alert } from 'react-native';
import { styles } from '../style/EnterNewTruckStyle';
import { Dropdown } from 'react-native-material-dropdown';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Header from '../components/Header';

export default function TruckInfo(props) {
    
    const [grower, setGrower] = useState('');
    const [almondType, setAlmondType] = useState('');
    const [field, setField] = useState('');
    const [license, setLicense] = useState("");
    const [weight, setWeight] = useState(0);
    const [textWeight, setTextWeight] = useState("");
    const [outshell, setOutshell] = useState(true);
    const [inshell, setInshell] = useState(false);

    const createAlert = (title: string, body: string) =>
    Alert.alert(
        title, 
        body,
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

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

    const onSubmit = () => {
        // TODO: need to be completed for functionality
        if (grower === "" || almondType === "" || field === "" ) {
            createAlert("Missing Selection", "Please make sure to select a grower, almond type, and field!");
            return;
        }
        if (license === "") {
            createAlert("License Plate Missing", "You can't enter a truck without a license plate!");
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
                    <Dropdown style={styles.label2} overlayStyle={styles.overlay} labelTextStyle={styles.label2} itemTextStyle={styles.label2} label='Grower' data={growerData} onChangeText={(value) => setGrower(value)} />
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
                        <Label style={styles.field}>License Plate:</Label>
                        <Input style={styles.text} placeholder="1234ABCD" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLicense(text)} />
                    </Item>
                    <Item style={styles.label2}>
                        <Label style={styles.field}>Weight:</Label>
                        <Input style={styles.text} placeholder="12500" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTextWeight(text)} />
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