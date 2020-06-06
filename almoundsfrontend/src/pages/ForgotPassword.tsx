import React, {useState} from 'react';
import { useFonts } from '@use-expo/font';
import { View, ImageBackground, Image, Text, Alert, StyleSheet, Dimensions} from 'react-native';
import { Form, Label, Card, Item, Input } from 'native-base';
import { Button } from 'react-native-elements';
import Spinner from 'react-native-loading-spinner-overlay';
import { AppLoading } from 'expo';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import api from '../conf';
import { showMessage, hideMessage } from "react-native-flash-message";

const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
    innerlabel: {
        fontFamily: 'Quicksand-Medium',
    },
    input: {
        fontFamily: 'Quicksand-Medium',
    },
    backgroundImage:{
        flex: 1,
        width: '100%',
        height: '100%',
        justifyContent: "center",
        alignItems: "center",
        opacity: 1
    }, 
    label: {
        fontFamily: 'Quicksand-Bold',
        fontSize: 0.07 * width,
        marginTop: 30,
        alignItems: 'center',
        textAlign: 'center',
        marginLeft: "6%"
    },
    container: {
      flex: 1,
      alignItems: 'center',
    },
    useForm: {
        width: "100%",
        backgroundColor: '#FFFFFF',
        alignSelf: 'center',
        justifyContent: 'center',
        borderRadius: 0.03 * height,
        paddingBottom: 0.03 * height,
    },
    form: {
        flex: .25,
        width: "90%",
        alignSelf: 'center',
        borderRadius: 0.03 * height,
        backgroundColor: "#FFFFFF",
    },
    button: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        color: "#ffffff",
    },
    fix: {
        width: "95%",
        alignSelf: 'center',
        alignItems: 'center',
        paddingTop: .02 * height, 
        borderRadius: 0.03 * height,
        paddingBottom: 0.03 * height,
    },
    emailButton: {
        backgroundColor: "#24E056",
        borderRadius: 0.03 * height,
        width: 0.75 * width,
    },
    backButton: {
        backgroundColor: "#4DC1F7",
        borderRadius: 0.03 * height,
        width: 0.75 * width,
    },
    disabled: {
        backgroundColor: "#B3B3B3",
        borderRadius: 0.03 * height,
        width: 0.75 * width,
    },
    buttonWrapper: {
        marginTop: "8%",
        alignItems: 'center',
    },
    buttonWrapper2: {
        marginTop: "5%",
        alignItems: 'center',
    },
    field: {
        alignSelf: 'center',
        marginRight: 0.03 * width,
    },
    lock: {
        flex: .4,
        maxWidth: "30%",
        maxHeight: "20%",
        alignSelf: 'center',
    },
    spinnerTextStyle: {
        color: '#FFF',
        fontFamily: 'Quicksand-Medium',
    },
    notif: {
        fontFamily: "Quicksand-Medium"
    },
    notiftitle: {
      fontFamily: "Quicksand-Bold"
    }
});

export default function ForgotPassword(props) {
    const [isLoaded] = useFonts(customFonts);
    const [username, setUsername] = useState("");
    const [spinner, setSpinner] = useState(false);

    const backtologin = () => {
        hideMessage();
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

    async function onSubmit () {
        setSpinner(true);
        let apiBaseUrl: string = '/api/users/forgotpassword';
        let payload : object = {
            "username": username
        };
        let success = false;
        await api.post(apiBaseUrl, payload)
            .then(function(reponse) {
                console.log("Email sent");
                success = true;
                setSpinner(false);
                setUsername("");
            })
            .catch(function() {
                console.log("Username does not exist");
                setSpinner(false);
                setUsername("");
            })
        if (success) {
            showMessage({
                message: "Successful",
                description: "An email has been sent to the admins containing your login information.\nTap to dismiss.",
                type: "success",
                autoHide: false,
                textStyle: styles.notif,
                titleStyle: styles.notiftitle
            });
        } else {
            showMessage({
                message: "Incorrect Information",
                description: "The username you entered cannot be found.\nTap to dismiss.",
                type: "danger",
                autoHide: false,
                textStyle: styles.notif,
                titleStyle: styles.notiftitle
            });
        }

    };

    const enterUsername = (text) => {
        hideMessage();
        setUsername(text);
    }
    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return(
            <KeyboardAwareScrollView
                style={{ backgroundColor: '#C0B8AF' }}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container}
                scrollEnabled={false}>
                <ImageBackground style= { styles.backgroundImage } source={require('../../assets/background-image2.jpg')}>
                    <View style={{flex: .15}}></View>
                    <Image style={styles.lock} source={require('../../assets/padlock.png')}/>
                    <View style={{flex: .1}}></View>
                    <Card style={styles.form}>
                        <Form style={styles.useForm}>
                            <View style={styles.fix}>
                                <Text style={styles.label}>Forgot Password?</Text>
                                <Item style={styles.field} floatingLabel>
                                    <Label style={styles.innerlabel}>Username</Label>
                                    <Input style={styles.input} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={enterUsername} value={username} />
                                </Item> 
                                <Button title="Send Email" titleStyle={styles.button} disabled={username==""} disabledStyle={styles.disabled} disabledTitleStyle={styles.button} containerStyle={styles.buttonWrapper} buttonStyle={styles.emailButton} onPress={() => onSubmit()}/>
                                <Button title="Back" titleStyle={styles.button} containerStyle={styles.buttonWrapper2} buttonStyle={styles.backButton} onPress={() => backtologin()}/>
                            </View>
                        </Form>
                    </Card>
                    <View style={{flex: .08}}></View>
                    <Spinner
                        visible={spinner}
                        textContent="Sending"
                        textStyle={styles.spinnerTextStyle}
                    />
                </ImageBackground>
            </KeyboardAwareScrollView>
        );
    }
}
/* 
       <View style={styles.container}>
            <ImageBackground style= { styles.backgroundImage } source={require('../../assets/background-image1.jpg')}>
                <Image  style={styles.lock} source={require('../../assets/padlock.png')}/>
                <Text style={styles.label}>Forgot Your Password?</Text>
                <View style={styles.fieldbox}>  
                        <Form style={styles.formView}>
                            <Card style={styles.form}>
                                <Item floatingLabel style={styles.label}>
                                    <Label style={styles.label2}>Username</Label>
                                    <Input style={styles.input} returnKeyType="done" onChangeText={(text) => setUsername(text)} autoCapitalize="none" onSubmitEditing={() => onSubmit()} autoCorrect={false} value={username}/>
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
        */