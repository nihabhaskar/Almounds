import React, {useState} from 'react';
import { Form, Input, Item, Label, Button, Card, Icon } from 'native-base';
import { View, Image, ImageBackground, Text } from 'react-native';
import {styles} from '../style/LoginStyle';
import {AuthContext} from '../navigation/context';

export default function Login({navigation}) {
    // user, password, and hidden text tokens
    const [user, setUser] = useState("");
    const [password, setPass] = useState("");
    const [secureText, setSecureText] = useState(true);

    // Icon for password visibility
    const eye = (secureText ? "eye" : "eye-slash");

    // signIn functions from Navigation
    const { admin, escort, scaler } = React.useContext(AuthContext);

    // handle submission of form
    function onSubmit (event) {
        event.preventDefault();
        console.log(user);
        console.log(password);
        // This part should only happen when login is succesfull
        // Should also be conditional based on role type (all 3 roles have already been imported)
        // For now, you can change this manually to try a different role.
        admin();
    }

    return (
        <View style={styles.container}>
            <ImageBackground style= { styles.backgroundImage } source={require('../../assets/background-image.png')}>
            <Image
            style={styles.Logo}
            source={require('../../assets/almounds.png')}
            />
            <View style={styles.userpassword}>
                <Card rounded style={styles.form}>
                        <Form style={{position: 'absolute', width: "95%"}}>
                            <Item floatingLabel style={styles.label}>
                                <Label>Username</Label>
                                <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setUser(text)} />
                            </Item>
                            <Item floatingLabel style={styles.label}>
                                <Label>Password</Label>
                                <Input returnKeyType="done" secureTextEntry={secureText} autoCapitalize="none" autoCorrect={false} onChangeText={(pass) => setPass(pass)} />     
                                <Icon type="FontAwesome" name={eye} onPress={() => setSecureText(!secureText)} />  
                            </Item>
                            <View style={{alignItems: 'center', position: 'relative', width: "100%"}}>
                            <Button style={styles.buttonCont} onPress={(event) => onSubmit(event)} >
                                <Text style={styles.button}>Sign In</Text>
                            </Button>
                        </View>
                        </Form>
                    </Card>
                </View>
                </ImageBackground>
        </View>
    );
}
  