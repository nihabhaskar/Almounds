  import React, { useState, useCallback } from 'react';
import { useFonts } from '@use-expo/font';
import { useFocusEffect } from '@react-navigation/native';
import { Alert, View, Text, TouchableOpacity, FlatList, StyleSheet, Dimensions, ScrollView, SafeAreaView, RefreshControl } from 'react-native';
import { Dropdown } from 'react-native-material-dropdown';
import { AppLoading } from 'expo';
import { AuthContext } from '../navigation/context';
import Header from '../components/Header';
import api from '../conf';

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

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
                    <Label style={styles.titleLabel}>Current Stockpile: 123 For Load with ID: {props.route.params.loadToEdit.huller_ticket} </Label>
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