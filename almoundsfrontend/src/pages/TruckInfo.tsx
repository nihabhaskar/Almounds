import React, {useState} from 'react';
import { Form, Input, Item, Label, Button, Card, Icon } from 'native-base';
import { StyleSheet, View, Image, ImageBackground, Text } from 'react-native';
import { styles } from '../style/TruckInfoStyle'

export default function TruckInfo(props) {

    const [grower, setGrower] = useState("");
    const [almondType, setAlmondType] = useState("");
    const [field, setField] = useState("");
    const [license, setLicense] = useState("");
    const [weight, setWeight] = useState("");

    const onSubmit = (event) => {
        // TODO: need to be completed for functionality and return to Home page
    }

    // finish here
    return (
        <View style={styles.container}>
            <Form style={styles.form}>
                <Label style={styles.titleLabel}>Enter Truck Information</Label>
                <Item floatingLabel style={styles.label}>
                    <Label>Grower</Label>
                    <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setGrower(text)} />
                </Item>
                <Item floatingLabel style={styles.label}>
                    <Label>Almond Type</Label>
                    <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setAlmondType(text)} />
                </Item>
                <Item floatingLabel style={styles.label}>
                    <Label>Field</Label>
                    <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setField(text)} />
                </Item>
                <Item floatingLabel style={styles.label}>
                    <Label>License Plate</Label>
                    <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLicense(text)} />
                </Item>
                <Item floatingLabel style={styles.label}>
                    <Label>Initial Weight</Label>
                    <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setWeight(text)} />
                </Item>
            <View style={styles.buttonRow}>
                <Button style={styles.buttonCont} onPress={(event) => onSubmit(event)} >
                    <Text style={styles.button}>Submit</Text>
                </Button>
                <Text>   </Text>
                <Button style={styles.buttonCont} onPress={(event) => onSubmit(event)} >
                    <Text style={styles.button}>Enter Weight</Text>
                </Button>
            </View>
            </Form>
        </View>
    );
}