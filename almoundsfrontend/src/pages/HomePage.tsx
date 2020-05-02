import React, {useState} from 'react';
import { Form, Input, Item, Label, Button, Card, Icon } from 'native-base';
import { StyleSheet, View, Image, ImageBackground, Text } from 'react-native';
import {styles} from '../style/LoginStyle'
import api from '../conf';

export default function HomePage(props) {
    const { navigation } = props;

   
    return (
    <View style={styles.container}>
        <Text>You logged in</Text>
      </View>
    );
}