import React, {useState} from 'react';
import { View, ImageBackground, Image, Text, TextInput } from 'react-native';
import { Form, Label, Button, Card, Item, Input, Icon } from 'native-base';
import {styles} from '../style/ForgotPasswordStyle'

export default function ForgotPassword() {
    const [username, setUsername] = useState("");

    return(
        <View style={styles.container}>
            <ImageBackground style= { styles.backgroundImage } imageStyle={{opacity: .7}} source={require('../../assets/almonds.png')}>
                <Image  style={styles.lock} source={require('../../assets/padlock.png')}/>
                <Text style={styles.label}>Forgot Your Password?</Text>
                <View style={styles.fieldbox}>  
                        <Form style={{position: 'absolute', width: "95%"}}>
                            <Card rounded style={styles.form}>
                                <Item floatingLabel style={styles.label}>
                                    <Label style={styles.label2}>Username</Label>
                                    <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setUsername(text)}/>
                                </Item>
                            </Card>
                            <View style={{alignItems: 'center', position: 'relative', width: "100%"}}>
                                <Button disabled={username==""} style={styles.buttonCont} >
                                    <Text style={styles.button}>Send Email</Text>
                                </Button>
                            </View>
                        </Form>
                </View>
            </ImageBackground>
        </View>
    );
}
//<TextInput style={styles.label2} placeholder="Username: 'johndoe'"/>