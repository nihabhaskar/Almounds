import React, {useState} from 'react';
import { useFonts } from '@use-expo/font';
import { View, ImageBackground, Image, Text, TextInput, Alert, StyleSheet, Dimensions} from 'react-native';
import { Form, Label, Button, Card, Item, Input, Icon } from 'native-base';
import { AppLoading } from 'expo';
import api from '../conf';

const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
    logo: {
        width: '80%',
        height: '40%',
        alignSelf: 'center',
    },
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
      backgroundColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
    },
    useForm: {
        position: 'absolute', 
        width: "95%",
    },
    buttonView: {
        alignItems: 'center', 
        position: 'relative',
        width: "100%"
    },
    form: {
        flex: 1,
        backgroundColor: "#ffffff",
        width: "100%",
        alignSelf: 'center',
        position: 'relative',
        borderRadius: 0.06 * width,
    },
    button: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Medium",
        fontWeight: "500",
        alignItems: 'center',
        textAlign: 'center',
        color: "#ffffff",
    },
    loginButton: {
        top: .027 * height,
        width: "90%",
        backgroundColor: "#4DC1F7",
        flexDirection: "row",
        justifyContent: "center",
        borderRadius: .02 * height,
        left: .025 * width
    },
    passButton: {
        top: .04 * height,
        width: "90%",
        backgroundColor: "#919799",
        flexDirection: "row",
        justifyContent: "center",
        borderRadius: .02 * height,
        left: .025 * width
    },
    userpassword: {
        flex: 1, 
        alignItems: 'center', 
        maxHeight: "35%", 
        height: "20%", 
        position: 'relative', 
        width: "90%", 
        alignSelf: 'center'
    },
    lock: {
        width: '20%',
        height: '12%',
        alignSelf: 'center',
        marginBottom:'6%',
    },
});

export default function ForgotPassword(props) {
    const [isLoaded] = useFonts(customFonts);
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
    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return(
            <View style={styles.container}>
                <ImageBackground style={ styles.backgroundImage } source={require('../../assets/background-image2.jpg')}>
                <Image style={styles.lock} source={require('../../assets/padlock.png')}/>
                <View style={styles.userpassword}>     
                    <Card style={styles.form}>
                        <Form style={styles.useForm}>
                            <Text style={styles.label}>Forgot Password?</Text>
                            <Item floatingLabel>
                                <Label style={styles.innerlabel}>Username</Label>
                                <Input style={styles.input} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setUsername(text)} value={username} />
                            </Item> 
                            <View style={styles.buttonView}>
                                <Button style={styles.loginButton} disabled={username==""} onPress={() => onSubmit()} >
                                    <Text style={styles.button}>Send Email</Text>
                                </Button>
                                <Button style={styles.passButton} onPress={() => backtologin()} >
                                    <Text style={styles.button}>Back</Text>
                                </Button>
                            </View>
                        </Form>
                    </Card>
                </View>
            </ImageBackground>
        </View>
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