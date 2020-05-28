import React, { useState } from 'react';
import { Form, Label, Button, Text, Item, Input } from 'native-base';
import { View, Alert } from 'react-native';
import { styles } from '../style/EnterFinalWeightStyle';
import Header from '../components/Header';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import api from '../conf';


export default function EnterFinalWeight(props) { 



    const [textFinalWeight, setTextFinalWeight] = useState(props.route.params.loadToEdit.final_weight.toString());
    const [hullerTicket, setHullerTicket] = useState(props.route.params.loadToEdit.huller_ticket);
    const [showModal, setModal] = useState(false);


    // TODO: Add functionality so that the load is removed from current loads once a weight is entered
    const onUpdate = () => {
        // TODO: finish for complete functionality to update values
        props.navigation.navigate('Current Loads');
    }



    async function update_load () {
        setModal(false);
        let apiBaseUrl: string = '/api/loads/updateload';
        Alert.alert("Updating", "Please Wait.");

        let payload : object = {
            "license_plate": props.route.params.loadToEdit.license_plate,
            "almond_type": props.route.params.loadToEdit.almound_type,
            "grower": props.route.params.loadToEdit.grower,
            "field": props.route.params.loadToEdit.field,
            "huller_ticket": props.route.params.loadToEdit.huller_ticket,
            "initial_weight": props.route.params.loadToEdit.intial_weight,
            "final_weight": parseFloat(textFinalWeight),
            "is_dropped_off": props.route.params.loadToEdit.is_dropped_off,
            "inshell": props.route.params.loadToEdit.inshell,
            "handler": props.route.params.loadToEdit.handler,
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

        setTextFinalWeight('');


        props.navigation.navigate('Current Loads');
    }



    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Enter Final Weight" type="md-arrow-round-back"/>
            <KeyboardAwareScrollView
               style={{ backgroundColor: '#ffffff' }}
               resetScrollToCoords={{ x: 0, y: 0 }}
               contentContainerStyle={styles.container}
               scrollEnabled={true}>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Weight for Load with ID: {hullerTicket} </Label>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Final Weight:</Label>
                        <Input style={styles.text} value={textFinalWeight} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTextFinalWeight(text)} />
                    </Item>
                    <Button style={styles.buttonCont} onPress={() => update_load()} >
                        <Text style={styles.button}>Update</Text>
                    </Button>
                </Form>
            </View>
            </KeyboardAwareScrollView>

        </View>
    );
};
