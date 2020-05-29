import React, { useState } from 'react';
import { useFonts } from '@use-expo/font';
import { Form, Input, Item, Label, Button, Card, Icon } from 'native-base';
import { View, Image, ImageBackground, Text, Alert, StyleSheet, Dimensions } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { AppLoading } from 'expo';
import { AuthContext } from '../navigation/context';
import api from '../conf';

const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
};

let width = Dimensions.get('window').width
let height = Dimensions.get('window').height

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
    }
});
  
export default function Login(props) {
    // Font
    const [isLoaded] = useFonts(customFonts);

    // user, password, and hidden text tokens
    const [user, setUser] = useState("");
    const [password, setPass] = useState("");
    const [secureText, setSecureText] = useState(true);

    // Icon for password visibility
    const eye = (secureText ? "eye" : "eye-slash");

    // signIn functions from Navigation
    const { admin, escort, scaler, setCurrUser } = React.useContext(AuthContext);

    // Alert if incorrect information
    const createAlert = () =>
    Alert.alert(
      "Incorrect \n Username/Password",
      "The information you entered does not exist as an almounds account. Please check your credentials and re-enter your information or visit our Forgot Password page",
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

    const forgotPassword = () => {
        props.navigation.navigate('ForgotPassword');
    }

    function onSubmit () {
        let apiBaseUrl: string = '/api/users/login';

        let payload : object = {
            "username": user,
            "password": password
        };

        api.post(apiBaseUrl, payload)
            .then( function(response) {
                setCurrUser(response.data.user)
                if (response.data.user.role === "admin") {
                    admin();
                } else if (response.data.user.role === "escort") {
                    escort();
                } else {
                    scaler();
                }
            })
            .catch(function() {
                console.log("Incorrect username and/or password");
                createAlert();
                setUser('');
                setPass('');
            })
    };
    
    if (!isLoaded) {
        return <AppLoading/>; 
    } else {
        return (
            <KeyboardAwareScrollView
                style={{ backgroundColor: '#b18d68' }}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container}
                scrollEnabled={false}>
                <ImageBackground style= { styles.backgroundImage } source={require('../../assets/background-image1.jpg')}>
                <Image
                style={styles.logo}
                source={require('../../assets/almounds.png')}
                />
                <View style={styles.userpassword}>
                    <Card style={styles.form}>
                        <Form style={styles.useForm}>
                            <Item floatingLabel>
                                <Label style={styles.innerlabel}>Your Username</Label>
                                <Input style={styles.input} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setUser(text)} value={user} />
                            </Item> 
                            <Item floatingLabel>
                                <Label style={styles.innerlabel}>Password</Label>
                                <Input style={styles.input} returnKeyType="done" secureTextEntry={secureText} onSubmitEditing={(event) => onSubmit()} autoCapitalize="none" autoCorrect={false} onChangeText={(pass) => setPass(pass)} value={password} />     
                                <Icon type="FontAwesome" name={eye} onPress={() => setSecureText(!secureText)} />  
                            </Item>
                            <View style={styles.buttonView}>
                                <Button style={styles.loginButton} onPress={() => onSubmit()} >
                                    <Text style={styles.button}>Sign In</Text>
                                </Button>
                                <Button style={styles.passButton} onPress={() => forgotPassword()} >
                                    <Text style={styles.button}>Forgot Password</Text>
                                </Button>
                            </View>
                        </Form>
                    </Card>
                </View>
                </ImageBackground>
            </KeyboardAwareScrollView>
        );
    }
}