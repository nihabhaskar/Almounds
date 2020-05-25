import React, {useState} from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Form, Input, Item, Label, Button, CheckBox, Body, ListItem, Icon } from 'native-base';
import { View, Text, Modal, Alert} from 'react-native';
import { styles } from '../style/UserSettingsStyle';
import Header from '../components/Header';
import api from '../conf';
import { AuthContext } from '../navigation/context';

export default function UserSettings(props) {

    //current user information
    const { getCurrUser, setCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();

    const [usernm, setUsername] = useState(user.username);
    const [firstName, setFirstName] = useState(user.first_name);
    const [lastName, setLastName] = useState(user.last_name);
    const [language, setLanguage] = useState(user.language);
    const [isEnglish, setIsEnglish] = useState(user.language === "english");
    const [isSpanish, setIsSpanish] = useState(user.language === "spanish");
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword1, setNewPassword1] = useState("");
    const [newPassword2, setNewPassword2] = useState("");
    const [showModal, setModal] = useState(false);
    const [showInnerModal, setInnerModal] = useState(false);
    const [secureText, setSecureText] = useState(true);
    const [secureText2, setSecureText2] = useState(true);
    const [secureText3, setSecureText3] = useState(true);

    //icon for password visibility
    const eye = (secureText ? "eye" : "eye-slash");
    const eye2 = (secureText2 ? "eye" : "eye-slash");
    const eye3 = (secureText3 ? "eye" : "eye-slash");

    //initialize fields on page render
    useFocusEffect(
        React.useCallback(() => {
            console.log("updated")
            user = getCurrUser();
            setUsername(user.username);
            setFirstName(user.first_name);
            setLastName(user.last_name);
            setLanguage(user.language);
            setIsEnglish(user.language === "english");
            setIsSpanish(user.language == "spanish");
        }, [])
    )

    //success alerts
    function createUpdatedAlert(message: str) {
        Alert.alert(
        "Successful",
        message,
        [
            { text: "OK", onPress: () => onCancel() }
        ],
        { cancelable: false }
    )};

    //error allerts
    function createErrorAlert (message: str) {
        Alert.alert(
        "Error",
        message,
        [
            { text: "OK", onPress: () => console.log("OK Pressed") }
        ],
        { cancelable: false }
    )};

    //update user information
    async function onUpdate () {

        let ifContinue = true;

        //if username has been changed
        if(usernm !== user.username) {
            let apiCheckUrl: string = '/api/users/getuserbyusername';
            await api.get(apiCheckUrl, {params: {username: usernm } })
                .then(function(response) {
                    console.log("username exists");
                    createErrorAlert("Username already exists. Please enter a different username.");
                    setUsername(user.username);
                    ifContinue = false;
                })
                .catch(function(response) {
                    console.log("username does not exist");
                })
        }

        if(ifContinue) {

            //update firstname, lastname, username
            let apiBaseUrl: string = '/api/users/updatecurrentuser';
            let payload : object = {
                "username": usernm,
                "first_name": firstName,
                "last_name": lastName,
                "id": user.id
            };

            await api.put(apiBaseUrl, payload)
                .then(function(response) {
                    console.log("user updated");
                    setCurrUser(response.data.user);
                })
                .catch(function(response) {
                    console.log("user cannot be updated");
                    createErrorAlert("User does not exist");
                    throw response;
                })
                
            //update language
            let apiLanguageURL: string = '/api/users/updatelanguage';
            let languagepayload : object = {
                "language": language,
                "id": user.id
            };

            await api.put(apiLanguageURL, languagepayload)
                .then(function(response) {
                    console.log("user language updated");
                    setCurrUser(response.data.user);
                })
                .catch(function() {
                    console.log("user does not exist");
                    createErrorAlert("User does not exist");
                    return;
                })

            //success message
            await createUpdatedAlert("Your user settings have been updated."); 
        }   
    }

    //go back to user settings page
    const onCancel = () => {
        setCurrentPassword("");
        setNewPassword1("");
        setNewPassword2("");
        setInnerModal(false);
        setModal(false);
    }

    //go to change password page
    const changePassword = () => {
        setModal(true);
    }

    //verify current password
    const checkCurrentPassword = () => {
        let apiBaseUrl: string = "/api/users/checkpassword";
        api.get(apiBaseUrl, {params: {id: user.id, password:currentPassword } })
            .then(function(response) {
                console.log("Correct Password.");
                setInnerModal(true);
            })
            .catch(function(response) {
                console.log("Incorrect Password.");
                createErrorAlert("Incorrect current password.");
                setCurrentPassword("");
            })
    }

    //set new password
    const getNewPassword = () => {
        if(newPassword1 === newPassword2) {
            let apiBaseURL: string="/api/users/updatepassword";
            let payload: object={
                "id":user.id,
                "password":newPassword1
            };

            api.put(apiBaseURL, payload)
                .then(function() {
                    createUpdatedAlert("Your password has been changed.");
                    
                })
        } else {
            createErrorAlert("New password inputs do not match. Please try again.");
            setNewPassword1("");
            setNewPassword2("");
        }
    }

    //change language to Spanish
    const changeToSpanish = () => {
        setIsSpanish(true);
        setIsEnglish(false);
        setLanguage("spanish");
    }

    //change language to English
    const changeToEnglish = () => {
        setIsEnglish(true);
        setIsSpanish(false);
        setLanguage("english");
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="User Settings" type="md-menu"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>User Settings</Label>
                    <Item style={styles.label} disabled={true}>
                        <Label style={styles.field}>First Name:</Label>
                        <Input style={styles.text} value={firstName} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setFirstName(text)} />
                    </Item>
                    <Item style={styles.label} disabled={true}>
                        <Label style={styles.field}>Last Name:</Label>
                        <Input style={styles.text} value={lastName} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLastName(text)} />
                    </Item>
                    <Item style={styles.label} disabled={true}>
                        <Label style={styles.field}>Username:</Label>
                        <Input style={styles.text} value={usernm} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setUsername(text)} />
                    </Item>
                    <Item style={styles.label} disabled={true}>
                        <Label style={styles.field}>Language:</Label>
                        <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} disabled={true} />
                    </Item>
                    <ListItem>
                    <CheckBox checked={isSpanish} onPress={() => changeToSpanish()} color="#00BFFF"/>
                        <Body>
                            <Label style={styles.language}>Spanish</Label>
                        </Body>
                    </ListItem>
                    <ListItem>
                        <CheckBox checked={isEnglish} onPress={() => changeToEnglish()} color="#00BFFF"/>
                        <Body>
                            <Label style={styles.language}>English</Label>
                        </Body>
                    </ListItem>
                    <Button style={styles.buttonCont} onPress={() => changePassword()} >
                        <Text style={styles.button}>Change Password</Text>
                    </Button>
                    <Button style={styles.buttonCont} onPress={() => onUpdate()} >
                            <Text style={styles.button}>Update</Text>
                    </Button>
                    <View style={styles.container}>
                        <Modal visible={showModal}>
                            <View style={styles.container}>
                                <Form style={styles.form}>
                                    <View>
                                        <Item style={styles.label} disabled={true}>
                                            <Input placeholder="Current Password" secureTextEntry={secureText} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setCurrentPassword(text)} value={currentPassword}/>
                                            <Icon type="FontAwesome" name={eye} onPress={() => setSecureText(!secureText)} /> 
                                        </Item>
                                        <Button style={styles.buttonCont} disabled={currentPassword==""} onPress={() => checkCurrentPassword()} >
                                            <Text style={styles.button}>Submit</Text>
                                        </Button>
                                        <Button style={styles.buttonCont} onPress={() => onCancel()} >
                                            <Text style={styles.button}>Cancel</Text>
                                        </Button>
                                        <Modal visible={showInnerModal}>
                                            <View style={styles.container}>
                                                <Form style={styles.form}>
                                                    <Item style={styles.label} disabled={true}>
                                                        <Input placeholder="New Password" secureTextEntry={secureText2} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setNewPassword1(text)} value={newPassword1} />
                                                        <Icon type="FontAwesome" name={eye2} onPress={() => setSecureText2(!secureText2)} /> 
                                                    </Item>
                                                    <Item style={styles.label} disabled={true}>
                                                        <Input placeholder="New Password" secureTextEntry={secureText3} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setNewPassword2(text)} value={newPassword2}/>
                                                        <Icon type="FontAwesome" name={eye3} onPress={() => setSecureText3(!secureText3)} /> 
                                                    </Item>
                                                    <Button style={styles.buttonCont} disabled={newPassword1=="" || newPassword2==""} onPress={() => getNewPassword()} >
                                                        <Text style={styles.button}>Confirm</Text>
                                                    </Button>
                                                    <Button style={styles.buttonCont} onPress={() => onCancel()} >
                                                        <Text style={styles.button}>Cancel</Text>
                                                    </Button>
                                                </Form>
                                            </View>
                                        </Modal>
                                    </View>
                                </Form>
                            </View>
                        </Modal>
                    </View>
                </Form>
            </View>
        </View>
    );
}
