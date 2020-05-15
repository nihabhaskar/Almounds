import React from 'react';
import {StyleSheet, View, Text, Picker} from 'react-native';
import { Form, Input, Item, Label, Button } from 'native-base';
import { styles } from '../style/EnterFinalWeightStyle';
import Header from '../components/Header';

export default function EnterFinalWeight(props) { 
    return (
        <View style={{flex: 1}}>
        <Header {...props} name="Enter Final Weight" type="md-menu"/>
        <View style={styles.container}>
            <Form style={styles.form}>
                <Label style={styles.titleLabel}>Enter Final Weight</Label>
                <Item floatingLabel style={styles.label}>
                    <Label>Final Weight</Label>
                    <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setWeight(text)} />
                </Item>
            <View style={styles.buttonRow}>
                <Button style={styles.buttonCont} onPress={(event) => onSubmit(event)} >
                    <Text style={styles.button}>Submit</Text>
                </Button>
            </View>
            </Form>
        </View>
    </View>
    );
};
