import React, {useState} from 'react';
import { Form, Input, Item, Label, Button, Card, Icon } from 'native-base';
import { View, Image, ImageBackground, Text, Alert } from 'react-native';
import {styles} from '../style/LoginStyle';
import {AuthContext} from '../navigation/context';
import api from '../conf';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import DropdownAlert from 'react-native-dropdownalert';

export default function Login(props) {
    // user, password, and hidden text tokens
    const [user, setUser] = useState("");
    const [password, setPass] = useState("");
    const [secureText, setSecureText] = useState(true);

    // Icon for password visibility
    const eye = (secureText ? "eye" : "eye-slash");

    // signIn functions from Navigation
    const { admin, escort, scaler, setCurrUser } = React.useContext(AuthContext);

    const createAlert = () =>
    Alert.alert(
      "Incorrect Information",
      "Something you entered is incorrect. If you are sure you have correctly typed your username and password, please visit the forgot password page",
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
                if (response.data.user.role == "admin") {
                    admin();
                } else if (response.data.user.role == "escort") {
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

    return (
        <KeyboardAwareScrollView
            style={{ backgroundColor: '#874c16' }}
            resetScrollToCoords={{ x: 0, y: 0 }}
            contentContainerStyle={styles.container}
            scrollEnabled={false}>
            <ImageBackground style= { styles.backgroundImage } source={require('../../assets/background-image1.jpg')}>
            <Image
            style={styles.Logo}
            source={require('../../assets/almounds.png')}
            />
            <View style={styles.userpassword}>
                <Card style={styles.form}>
                    <Form style={styles.useForm}>
                        <Item floatingLabel style={styles.label}>
                             <Label style={styles.innerlabel}>Your Username</Label>
                            <Input style={styles.input} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setUser(text)} value={user} />
                        </Item> 
                         <Item floatingLabel style={styles.label}>
                            <Label style={styles.innerlabel}>Password</Label>
                            <Input style={styles.input} returnKeyType="done" secureTextEntry={secureText} onSubmitEditing={(event) => onSubmit()} autoCapitalize="none" autoCorrect={false} onChangeText={(pass) => setPass(pass)} value={password} />     
                            <Icon type="FontAwesome" name={eye} onPress={() => setSecureText(!secureText)} />  
                        </Item>
                        <View style={styles.buttonView}>
                            <Button style={styles.buttonCont} onPress={() => onSubmit()} >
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
      
  