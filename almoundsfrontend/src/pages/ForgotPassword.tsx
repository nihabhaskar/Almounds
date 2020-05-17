import React, {useState} from 'react';
import { View, ImageBackground, Image, Text, TextInput, Alert } from 'react-native';
import { Form, Label, Button, Card, Item, Input, Icon } from 'native-base';
import {styles} from '../style/ForgotPasswordStyle'
import api from '../conf';

export default function ForgotPassword(props) {
    const [username, setUsername] = useState("");

    const backtologin = () => {
        props.navigation.navigate('Login');
    }


    const createErrorAlert = () =>
        Alert.alert(
        "Incorrect Information",
        "The username you entered cannot be found.",
        [
            { text: "OK", onPress: () => console.log("OK Pressed") }
        ],
        { cancelable: false }
    );

    const createSuccessAlert = () =>
        Alert.alert(
        "Successful",
        "An email has been sent to the admins containing your login information.",
        [
            { text: "OK", onPress: () => console.log("OK Pressed") }
        ],
        { cancelable: false }
    );

    function onSubmit () {
        let apiBaseUrl: string = '/api/users/forgotpassword';
        let payload : object = {
            "username": username
        };
        api.post(apiBaseUrl, payload)
            .then(function(reponse) {
                console.log("Email sent");
                createSuccessAlert();
                setUsername("");
            })
            .catch(function() {
                console.log("Username does not exist");
                createErrorAlert();
                setUsername("");
            })

    };

    return(
        <View style={styles.container}>
            <ImageBackground style= { styles.backgroundImage } source={require('../../assets/background-image1.jpg')}>
                <Image  style={styles.lock} source={require('../../assets/padlock.png')}/>
                <Text style={styles.label}>Forgot Your Password?</Text>
                <View style={styles.fieldbox}>  
                        <Form style={styles.formView}>
                            <Card rounded style={styles.form}>
                                <Item floatingLabel style={styles.label}>
                                    <Label style={styles.label2}>Username</Label>
                                    <Input style={styles.input} returnKeyType="done" onChangeText={(text) => setUsername(text)} autoCapitalize="none" onSubmitEditing={(event) => onSubmit()} autoCorrect={false} value={username}/>
                                </Item>
                            </Card>
                            <View style={styles.buttonView} >
                                <Button style={styles.button} disabled={username==""} onPress={() => onSubmit()} >
                                    <Text style={styles.buttonText}>Send Email</Text>
                                </Button>
                                <Button style={styles.cancelbutton} onPress={() => backtologin()} >
                                    <Text style={styles.buttonText}>Back</Text>
                                </Button>
                            </View>
                        </Form>
                </View>
            </ImageBackground>
        </View>
    );
}
