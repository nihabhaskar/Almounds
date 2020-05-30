import React, { useState } from 'react';
import { Alert, View, Text, TouchableOpacity, FlatList, StyleSheet, Modal, Dimensions, ScrollView, SafeAreaView, RefreshControl } from 'react-native';
import { useFonts } from '@use-expo/font';
import Header from '../components/Header';
import { Form, Label, Button, Item, Input } from 'native-base';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import api from '../conf';

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

//Define height and width of screen for proportions
let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
      alignItems: 'center',
      marginTop: "15%",
    },
    field: {
      fontWeight: "bold",
      fontFamily: "Quicksand-Bold",
    },
    form: {
      backgroundColor: "#fff",
      width: "90%",
      alignSelf: 'center',
      position: 'absolute',
      justifyContent: 'space-between'
    },
    button: {
      fontSize: 0.05 * width,
      fontFamily: "Quicksand-Medium",
      fontWeight: "500",
      alignItems: 'center',
      textAlign: 'center',
      color: "#fff",
    },
    buttonCont: {
      marginTop: 20,
      width: "100%",
      backgroundColor: "#A8A8A8",
      flexDirection: "row",
      justifyContent: "center",
      borderRadius: .011 * height,
    },
    modalText: {
      alignSelf: 'center',
      fontSize: 0.05 * width,
      fontFamily: "Quicksand-Bold",
      fontWeight: "bold",
      bottom: "2%"
    },
    label: {
      alignSelf: 'center',
    },
    titleLabel: {
      alignSelf: 'center',
      fontSize: 0.10 * width,
      fontFamily: "Quicksand-Medium",
      fontWeight: "500",
      bottom: "5%",
      textAlign: 'center',
    },
    modalLabel: {
      marginTop: "15%",
      alignSelf: 'center',
      fontSize: 0.10 * width,
      fontFamily: "Quicksand-Medium",
      fontWeight: "500",
      bottom: "5%",
      textAlign: 'center'

    },
    text: {
      fontFamily: 'Quicksand-Medium',
    }

    });

export default function EnterFinalWeight(props) { 
    

    const [textFinalWeight, setTextFinalWeight] = useState(props.route.params.loadToEdit.final_weight.toString());
    const [hullerTicket, setHullerTicket] = useState(props.route.params.loadToEdit.huller_ticket);
    const [showModal, setModal] = useState(false);

 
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
