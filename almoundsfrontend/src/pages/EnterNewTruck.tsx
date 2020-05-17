import React, {useState} from 'react';
import { Form, Input, Item, Label, Button } from 'native-base';
import { View, Text } from 'react-native';
import { styles } from '../style/EnterNewTruckStyle';
import { Dropdown } from 'react-native-material-dropdown';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {Picker} from '@react-native-community/picker';
import Header from '../components/Header';

export default function TruckInfo(props) {

    const [grower, setGrower] = useState('');
    const [almondType, setAlmondType] = useState('');
    const [field, setField] = useState('');
    const [license, setLicense] = useState("1234ABCD");
    const [weight, setWeight] = useState("12500");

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
       props.navigation.navigate('Home');
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Enter New Truck Info" type="md-menu"/>
            <KeyboardAwareScrollView
                style={{ backgroundColor: '#ffffff' }}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container}
                scrollEnabled={false}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Enter New Truck Info</Label>
                    <Dropdown overlayStyle={styles.overlay} containerStyle={styles.label} label='Grower' data={growerData} onChangeText={(value) => setGrower(value)} />
                    <Dropdown overlayStyle={styles.overlay} containerStyle={styles.label} label='Almond Type' data={almondTypeData} onChangeText={(value) => setAlmondType(value)} />
                    <Dropdown overlayStyle={styles.overlay} containerStyle={styles.label} label='Field' data={fieldData} onChangeText={(value) => setField(value)} />
                    <Item style={styles.label1}>
                        <Label style={styles.field}>License Plate:</Label>
                        <Input placeholder={license} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLocation(text)} />
                    </Item>
                    <Item style={styles.label2}>
                        <Label style={styles.field}>Weight:</Label>
                        <Input placeholder={weight} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setRows(text)} />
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