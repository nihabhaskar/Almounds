import React, { useState } from 'react';
import { useFonts } from '@use-expo/font';
import { Form, Input, Item, Label, Card, Icon } from 'native-base';
import { Button } from 'react-native-elements';
import { View, Image, ImageBackground, Text, Alert, StyleSheet, Dimensions } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { AppLoading } from 'expo';
import { AuthContext } from '../navigation/context';
import api from '../conf';

const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

let width = Dimensions.get('window').width
let height = Dimensions.get('window').height

const styles = StyleSheet.create({
    signInButton: {
        backgroundColor: "#23a9f7",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    forgotButton: {
        backgroundColor: "#B3B3B3",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    buttonWrapper: {
        marginTop: "7%",
    },
    buttonText: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        color: "#FFFFFF",
    },
    buttonRow: {
        width: "90%",
        alignSelf: 'center',
        justifyContent: "flex-end",
    },


    logo: {
        width: '80%',
        height: '40%',
        alignSelf: 'center',
    },
    smallcontainer: {
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center',
        
    },
    innerlabel: {
        fontFamily: 'Quicksand-Medium',
    },
    input: {
        fontFamily: 'Quicksand-Medium',
        alignItems: 'center',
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
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
    },

    form: {
        flex: 1,
        backgroundColor: "#ffffff",
        width: "100%",
        alignSelf: 'center',
        position: 'relative',
        borderRadius: 0.06 * width,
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
                            <Item style={styles.smallcontainer} floatingLabel>
                                <Label style={styles.innerlabel}>Your Username</Label>
                                <Input style={styles.input} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setUser(text)} value={user} />
                            </Item> 
                            <Item floatingLabel>
                                <Label style={styles.innerlabel}>Password</Label>
                                <Input style={styles.input} returnKeyType="done" secureTextEntry={secureText} onSubmitEditing={(event) => onSubmit()} autoCapitalize="none" autoCorrect={false} onChangeText={(pass) => setPass(pass)} value={password} />     
                                <Icon type="FontAwesome" name={eye} onPress={() => setSecureText(!secureText)} />  
                            </Item>
                            <View style={styles.buttonRow}>
                                <Button title="Sign In" titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.signInButton} onPress={() => onSubmit()}/>
                                <Button title="Forgot Password" titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.forgotButton} onPress={() => forgotPassword()}/>
                            </View>
                        </Form>
                    </Card>
                </View>
                </ImageBackground>
            </KeyboardAwareScrollView>
        );
    }
}