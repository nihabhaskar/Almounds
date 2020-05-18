import React, { useState } from 'react';
import { Form, Label, Button, Text, Item, Input } from 'native-base';
import { View, Alert } from 'react-native';
import { styles } from '../style/ChangeLocationStyle';
import Header from '../components/Header';

export default function EnterFinalWeight(props) { 

    const { hullerid } = props.route.params;
    const { stock } = props.route.params;


    // TODO: set fields to whatever passed in using props from Edit GridSSS
    const [stocky, setNewStocky] = useState('');

    // TODO: Add functionality so that the load is removed from current loads once a weight is entered
    const onUpdate = () => {
        // TODO: finish for complete functionality to update values
        props.navigation.navigate('Manual Override');
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Change Location" type="md-arrow-round-back"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Current Stockpile: 123 For Load with ID: {hullerid} </Label>
                    <Item style={styles.label}>
                        <Label style={styles.field}>New Stockpile:</Label>
                        <Input style={styles.text} placeholder={`${stocky} 234`} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setFinalWeight(text)} />
                    </Item>
                    <Button style={styles.buttonCont} onPress={() => onUpdate()} >
                        <Text style={styles.button}>Update Location</Text>
                    </Button>
                </Form>
            </View>
        </View>
    );
};