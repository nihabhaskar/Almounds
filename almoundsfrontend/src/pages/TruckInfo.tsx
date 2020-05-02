import React, {useState} from 'react';
import { Form, Input, Item, Label, Button, Card, Icon } from 'native-base';
import { StyleSheet, View, Image, ImageBackground, Text } from 'react-native';
import { styles } from '../style/TruckInfoStyle'
// import styles here

export default function TruckInfo(props) {

    const [grower, enterGrower] = useState("");
    const [almondType, enterAlmondType] = useState("");
    const [field, enterField] = useState("");
    const [license, enterLicense] = useState("");

    // asking to enter weight, but still needs to submit info
    const onSubmit = (event) => {

    }

    // finish here
    return (
        <View style={styles.container}>

        </View>
    );
}