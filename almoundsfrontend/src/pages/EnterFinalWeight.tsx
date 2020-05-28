import React, { useState } from 'react';
import { Form, Label, Button, Item, Input } from 'native-base';
import { styles } from '../style/EnterFinalWeightStyle';
import Header from '../components/Header';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import api from '../conf';
import { View, Text, Alert, Modal, ScrollView } from 'react-native';



export default function EnterFinalWeight(props) { 



    const [textFinalWeight, setTextFinalWeight] = useState(props.route.params.loadToEdit.final_weight.toString());
    const [hullerTicket, setHullerTicket] = useState(props.route.params.loadToEdit.huller_ticket);
    const [showModal, setModal] = useState(false);


    // TODO: Add functionality so that the load is removed from current loads once a weight is entered
 
    const createAlert = (title: string, body: string) =>
    Alert.alert(
        title, 
        body,
      [
        { text: "Okay.", onPress: () => alerted() }
      ],
      { cancelable: false }
    );

    const alerted = () => {
        console.log("OK Pressed");
        setModal(false);
    }

    const onUpdate  = () => {
        
        if (isNaN(parseInt(textFinalWeight, 10))){
                createAlert("Weight is not a number", "The truck weight must be a number.");
                return;
        }
        if (textFinalWeight === "0") {
            createAlert("Load Final Weight Missing", "Please enter the final weight.");
            return;
        }
        if(props.route.params.loadToEdit.initial_weight < parseFloat(textFinalWeight)) {
            createAlert("Final Weight Greater Than Initial Weight", "The final weight you entered is larger than the intial weight that the truck came in with. Please revise this.");
            return;
        }
    

        setModal(true);
    }



    async function update_load () {
        setModal(false);
        let apiBaseUrl: string = '/api/loads/enterfinweight';
        Alert.alert("Updating", "Please Wait.");

        let payload : object = {
            "id": props.route.params.loadToEdit.loadinfo_id,
            "final_weight": parseFloat(textFinalWeight),
        };

        await api.put(apiBaseUrl, payload)
        .then( function(response) {
            console.log("Weight was updated.");
        })
        .catch(function(error) {
            console.log("Weight was not updated.");
            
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
                        <Input style={styles.text} placeholder="2000 lbs" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTextFinalWeight(text)} />
                    </Item>
                    <Button style={styles.buttonCont} onPress={() => onUpdate()} >
                        <Text style={styles.button}>Update</Text>
                    </Button>
                </Form>
            </View>
            <View style={styles.container}>
                    <Modal visible={showModal}>
                        <View style={{flex: 1}}>
                            <Header {...props} name="Edit Load" type="md-arrow-round-back"/>
                            <View style={styles.container}>
                                <Form style={styles.form}>
                                        <Label style={styles.modalLabel}>Confirm Final Weight</Label>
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
};
