import React, {useState} from 'react';
import { Form, Input, Item, Label, Button, CheckBox, Body, ListItem } from 'native-base';
import { View, Text, Modal, Alert} from 'react-native';
import { styles } from '../style/AddUserStyle';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import api from '../conf';
import Header from '../components/Header';


export default function AddUser(props) { 

    const [user, setUser] = useState("");
    const [password, setPass] = useState("");
    const [firstname, setFirstName] = useState("");
    const [lastname, setLastName] = useState("");
    const [language, setLanguage] = useState("english");
    const [role, setRole] = useState("admin");
    const [isSelected, setSelection] = useState(false);
    const [isAdmin, setIsAdmin] = useState(true);
    const [isSacler, setIsScaler] = useState(false);
    const [isEscort, setIsEscort] = useState(false);
    const [showModal, setModal] = useState(false);

    function changeRole(role) {
        if (role === "admin") {
            setIsAdmin(true);
            setIsScaler(false);
            setIsEscort(false);
        } else if (role == "scaler") {
            setIsAdmin(false);
            setIsScaler(true);
            setIsEscort(false);
        } else {
            setIsAdmin(false);
            setIsScaler(false);
            setIsEscort(true);
        }
        setRole(role);
    }
    
    const createAlert = () =>
    Alert.alert(
      "Incomplete fields",
      "Make sure to enter values for all fields that are required for a user",
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

    function generate() {
        let charList = "abcdefghijklmnopqrstuvwxyz";
        charList += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        var password = "";
        for (let i = 0; i < 10; ++i) {
          password += charList[getRandomInt(0, charList.length - 1)];
        }
        return password;
    }

    function getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function generatePassword() {
        let password = generate()
        setPass(password);
    }

    function changeToSpanish () {
        setSelection(true);
        setLanguage("spanish")
    }

    function changeToEnglish () {
        setSelection(false);
        setLanguage("english");
    }

    function openModal() {
        if (user === "" || password === "" || firstname === "" || lastname === "") {
            createAlert()
        } else {
            setModal(true);
        }
    }

    function closeModal() {
        setModal(false);
    }


    function onSubmit (event) {
        event.preventDefault();
        setModal(false);
        let apiBaseUrl: string = '/api/users/createuser';

        let payload : object = {
            "role": role,
            "language": language,
            "password": password,
            "first_name": firstname,
            "last_name": lastname,
            "username": user
        };
        
        api.post(apiBaseUrl, payload)
            .then( function(response) {
                console.log("User is created");
            })
            .catch(function(error) {
                console.log("User already exists");
            })

        setUser('');
        setPass('');
        setFirstName('');
        setLastName('');
        setLanguage('english');
        setRole('admin');
    }

    return (
        <View style={styles.topview}>
            <Header {...props} name="Add User" type="md-arrow-round-back"/>
            <KeyboardAwareScrollView
            style={styles.keyboardscroll}
            resetScrollToCoords={{ x: 0, y: 0 }}
            contentContainerStyle={styles.container}
            scrollEnabled={false}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Add User</Label>
                    <Text></Text>
                    <View>
                    <Item FloatingLabel style={styles.label} disabled={true}>
                            <Label>Username:</Label>
                            <Input value={user} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setUser(text)} />
                        </Item>
                        <Item FloatingLabel style={styles.label} disabled={true}>
                            <Label>First Name:</Label>
                            <Input value={firstname} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setFirstName(text)} />
                        </Item>
                        <Item FloatingLabel style={styles.label} disabled={true}>
                            <Label>Last Name:</Label>
                            <Input value={lastname} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLastName(text)} />
                        </Item>
                    </View>
                    <View>
                        <Item FloatingLabel style={styles.label} disabled={true}>
                            <Label style={styles.label}>Role:</Label>
                            <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} disabled={true} />
                        </Item>
                        <ListItem>
                        <CheckBox checked={isAdmin} onPress={(event) => changeRole("admin")} color="#00BFFF"/>
                            <Body>
                                <Label>    Admin</Label>
                            </Body>
                        </ListItem>
                        <ListItem>
                            <CheckBox checked={isEscort} onPress={(event) => changeRole("escort")} color="#00BFFF"/>
                            <Body>
                                <Label>    Escort</Label>
                            </Body>
                        </ListItem>
                        <ListItem>
                            <CheckBox checked={isSacler} onPress={(event) => changeRole("scaler")} color="#00BFFF"/>
                            <Body>
                                <Label>    Scaler</Label>
                            </Body>
                        </ListItem>
                    </View>
                    <View>
                        <Item FloatingLabel style={styles.label} disabled={true}>
                            <Label style={styles.label}>Language:</Label>
                            <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} disabled={true} />
                        </Item>
                        <ListItem>
                        <CheckBox checked={isSelected} onPress={(event) => changeToSpanish()} color="#00BFFF"/>
                            <Body>
                                <Label>    Spanish</Label>
                            </Body>
                        </ListItem>
                        <ListItem>
                            <CheckBox checked={!isSelected} onPress={(event) => changeToEnglish()} color="#00BFFF"/>
                            <Body>
                                <Label>    English</Label>
                            </Body>
                        </ListItem>
                    </View>
                    <Button style={styles.buttonCont} onPress={(event) => generatePassword()} >
                            <Text style={styles.button}>Generate Password</Text>
                    </Button>
                    <Item FloatingLabel style={styles.label} disabled={true}>
                            <Label>Generated Password</Label>
                            <Input placeholder="" returnKeyType="done" autoCapitalize="none" editable={false} value={password} autoCorrect={false} />
                    </Item>
                    <Button style={styles.buttonCont} onPress={(event) => openModal()} >
                            <Text style={styles.button}>Add User</Text>
                    </Button>  
                </Form>
                <View style={styles.container}>
                    <Modal visible={showModal}>
                        <View style={styles.container}>
                            <Form style={styles.form}>
                                <View>
                                    <Label style={styles.modalLabel}>Confirm Add User</Label>
                                    <Text style={styles.modalText}>First Name: {firstname}</Text>
                                    <Text style={styles.modalText}>Last Name: {lastname}</Text>
                                    <Text style={styles.modalText}>Username:  {user}</Text>
                                    <Text style={styles.modalText}>Password:  {password}</Text>
                                    <Text style={styles.modalText}>Language:  {language}</Text>
                                    <Text style={styles.modalText}>Role: {role}</Text>
                                    <Button style={styles.buttonCont} onPress={(event) => onSubmit(event)} >
                                        <Text style={styles.button}>Submit</Text>
                                    </Button>
                                </View>
                                <Text></Text>
                                <Button style={styles.buttonCont} onPress={(event) => closeModal()} >
                                    <Text style={styles.button}>Cancel</Text>
                                </Button>
                            </Form>
                        </View>
                    </Modal>
                </View>
            </KeyboardAwareScrollView>
        </View>
    );
};