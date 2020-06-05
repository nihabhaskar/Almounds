import React, { useState } from 'react';
import { useFonts } from '@use-expo/font';
import { Form, Item, Input, Label, Card, Icon } from 'native-base';
import { View, Image, ImageBackground, Text, Alert, StyleSheet, Dimensions } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { AppLoading } from 'expo';
import { Button } from 'react-native-elements';
import { AuthContext } from '../navigation/context';
import api from '../conf';

const customFonts = {
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
};

let width = Dimensions.get('window').width
let height = Dimensions.get('window').height

const styles = StyleSheet.create({
    logo: {
        flex: .4,
        marginTop: .1 * height,
        height: "100%",
        width: "100%",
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
        alignItems: 'center',
    },
    form: {
        flex: .35,
        width: "90%",
        alignSelf: 'center',
        borderRadius: 0.03 * height,
        backgroundColor: "#FFFFFF",
    },
    form1: {
        width: "100%",
        backgroundColor: '#FFFFFF',
        alignSelf: 'center',
        justifyContent: 'center',
        borderRadius: 0.03 * height,
        paddingBottom: 0.03 * height,
    },
    fix: {
        width: "95%",
        alignSelf: 'center',
        alignItems: 'center',
        paddingTop: .02 * height, 
        borderRadius: 0.03 * height,
        paddingBottom: 0.03 * height,
    },
    field: {
        alignSelf: 'center',
        marginRight: 0.03 * width,
    },
    button: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        color: "#ffffff",
    },
    addButton: {
        backgroundColor: "#24E056",
        borderRadius: 0.03 * height,
        width: 0.75 * width,
    },
    editButton: {
        backgroundColor: "#4DC1F7",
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
                style={{ backgroundColor: '#C0B8AF' }}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container}
                scrollEnabled={false}>
                <ImageBackground style= { styles.backgroundImage } source={require('../../assets/background-image2.jpg')}>
                    <Image
                    style={styles.logo}
                    source={require('../../assets/almounds.png')}
                    />
                    <View style={{flex: .1}}></View>
                        <Card style={styles.form}>
                            <Form style={styles.form1}>
                                <View style={styles.fix}>
                                    <Item style={styles.field} floatingLabel>
                                        <Label style={styles.innerlabel}>Username</Label>
                                        <Input style={styles.input} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setUser(text)} value={user} />
                                    </Item> 
                                    <Item style={styles.field} floatingLabel>
                                        <Label style={styles.innerlabel}>Password</Label>
                                        <Input style={styles.input} returnKeyType="done" secureTextEntry={secureText} onSubmitEditing={(event) => onSubmit()} autoCapitalize="none" autoCorrect={false} onChangeText={(pass) => setPass(pass)} value={password} />     
                                        <Icon type="FontAwesome" name={eye} onPress={() => setSecureText(!secureText)} />  
                                    </Item>
                                    <Button title="Sign In" titleStyle={styles.button} containerStyle={styles.buttonWrapper} buttonStyle={styles.addButton} onPress={() => onSubmit()}/>
                                    <Button title="Forgot Password" titleStyle={styles.button} containerStyle={styles.buttonWrapper2} buttonStyle={styles.editButton} onPress={() => forgotPassword()}/>
                                </View>
                            </Form>
                        </Card>  
                    <View style={{flex: .15}}></View>
                </ImageBackground>
            </KeyboardAwareScrollView>
        );
    }
}