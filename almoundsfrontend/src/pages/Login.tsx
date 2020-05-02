import React, {useState} from 'react';
import { Form, Input, Item, Label, Button, Card, Icon } from 'native-base';
import { StyleSheet, View, Image, ImageBackground, Text } from 'react-native';
import {styles} from '../style/LoginStyle'
import api from '../conf';

export default function Login(props) {

    const [user, setUser] = useState("");
    const [password, setPass] = useState("");
    const [secureText, setSecureText] = useState(true);
    const { navigation } = props;

    const eye = (secureText ? "eye" : "eye-slash");

    const onSubmit = (event) => {
        event.preventDefault();

        let apiBaseUrl: string = '/api/user/login';

        let payload : object = {
            "username": user,
            "password": password
        };

        console.log(payload);

        api.post(apiBaseUrl, payload)
            .then( function(response) {
                navigation.navigate("HomePage");

            })
            .catch(function(error) {
                console.log("Incorrect username and/or password");
                setUser('');
                setPass('');
            })
    };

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
                            <Label>Your Username</Label>
                            <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setUser(text)} value={user} />
                        </Item>
                        <Item floatingLabel style={styles.label}>
                            <Label>Password</Label>
                            <Input returnKeyType="done" secureTextEntry={secureText} autoCapitalize="none" autoCorrect={false} onChangeText={(pass) => setPass(pass)} value={password} />     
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
  