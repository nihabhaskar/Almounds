import React, {useState} from 'react';
import { Form, Input, Item, Label, Button, Card, Icon } from 'native-base';
import { View, Image, ImageBackground, Text } from 'react-native';
import {styles} from '../style/LoginStyle';
import {AuthContext} from '../context';

export default function Login({navigation}) {

    const [user, setUser] = useState("");
    const [password, setPass] = useState("");
    const [secureText, setSecureText] = useState(true);
    const eye = (secureText ? "eye" : "eye-slash");
    const { signIn } = React.useContext(AuthContext);
    const onSubmit = (event) => {
        event.preventDefault();
        console.log(user);
        console.log(password);
        signIn();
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
                            <Label>Your Username</Label>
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
  