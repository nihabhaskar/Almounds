import React, {useState} from 'react';
import { useFonts } from '@use-expo/font';
import { useFocusEffect } from '@react-navigation/native';
import { Form, Input, Item, Label, CheckBox, Body, ListItem, Icon } from 'native-base';
import { View, Text, Modal, Alert, StyleSheet, Dimensions} from 'react-native';
import Header from '../components/Header';
import api from '../conf';
import { AuthContext } from '../navigation/context';
import i18n, { changeLocaleLanguage } from '../locales/translations';
import { AppLoading } from 'expo';
import { TextInput, DefaultTheme, HelperText } from 'react-native-paper';
import { showMessage, hideMessage } from "react-native-flash-message";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Button } from "react-native-elements";

const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
    'Quicksand-SemiBold': require('../../assets/fonts/Quicksand-SemiBold.ttf'),
};

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    language: {
        paddingLeft: 0.04 * width,
        fontFamily: "Quicksand-Medium",
    },
    field: {
        fontWeight: "bold",
        fontFamily: "Quicksand-Medium",
    },
    form: {
        backgroundColor: "#fff",
        width: "90%",
        alignSelf: 'center',
        position: 'absolute',
        justifyContent: 'space-between'
    },
    button: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        color: "#FFFFFF",
    },
    blueButton: {
        backgroundColor: "#4DC1F7",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
        },
    greenButton: {
        backgroundColor: "#24E056",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    redButton: {
        backgroundColor: "#EB2E00",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    grayButton: {
        backgroundColor: "#B3B3B3",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    buttonWrapper: {
        marginTop: "4%",
    },
    buttonRow: {
        flexDirection: 'row',
        width: "50%",
    },
    label: {
        alignSelf: 'center',
    },
    text: {
        fontFamily: "Quicksand-Medium",
    },
    titleLabel: {
        alignSelf: 'center',
        fontSize: 0.13 * width,
        fontFamily: "Quicksand-Bold",
        fontWeight: "500",
        bottom: "5%",
    },
    promptLabel: {
        alignSelf: 'center',
        fontSize: 0.08 * width,
        fontFamily: "Quicksand-SemiBold",
        fontWeight: "500",
        bottom: "5%",
        justifyContent: 'center',
    },
    input: {
        alignSelf: 'flex-end',
        justifyContent: 'center',
        width: "100%",
        backgroundColor: "#FFFFFF",
        flex: 1,
    },
    helper: {
        alignSelf: 'flex-end',
        justifyContent: 'center',
        width: "100%",
        backgroundColor: "#FFFFFF",
        flex: 1,
    },
    keyboardscroll: {
        backgroundColor: '#ffffff'
    },
    notif: {
        fontFamily: "Quicksand-Medium"
    },
    notiftitle: {
      fontFamily: "Quicksand-Bold"
    }
});

const theme = {
    ...DefaultTheme,
    colors: { 
        primary: 'black' 
    },
    roundness: 0.02 * height,
    fonts: { 
        regular: { 
            fontFamily: 'Quicksand-Medium' 
        }
    }
}

export default function UserSettings(props) {

    const [isLoaded] = useFonts(customFonts);

    //current user information
    const { getCurrUser, setCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language);

    const [usernm, setUsername] = useState(user.username);
    const [firstName, setFirstName] = useState(user.first_name);
    const [lastName, setLastName] = useState(user.last_name);
    const [language, setLanguage] = useState(user.language);
    const [isEnglish, setIsEnglish] = useState(user.language === "en");
    const [isSpanish, setIsSpanish] = useState(user.language === "sp");
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword1, setNewPassword1] = useState("");
    const [newPassword2, setNewPassword2] = useState("");
    const [showModal, setModal] = useState(false);
    const [showInnerModal, setInnerModal] = useState(false);
    const [secureText, setSecureText] = useState(true);
    const [secureText2, setSecureText2] = useState(true);
    const [secureText3, setSecureText3] = useState(true);
    const [unameList, setUnameList] = useState([]);

    //force update on page after language change
    const [, updateState] = React.useState();
    const forceUpdate = React.useCallback(() => updateState({}), []);

    //icon for password visibility
    const eye = (secureText ? "eye" : "eye-slash");
    const eye2 = (secureText2 ? "eye" : "eye-slash");
    const eye3 = (secureText3 ? "eye" : "eye-slash");

    let uString = '';
    let fString = '';
    let lString = '';

    //initialize fields on page render
    useFocusEffect(
        React.useCallback(() => {
            let apiBaseUrl: string = '/api/users/getallusers';
            let tempunames = [];
            api.get(apiBaseUrl)
            .then(
                function(response) {
                    for (var i = 0; i < response.data.users.length; i++) {
                        tempunames.push(response.data.users[i].username);
                    }
                    setUnameList(tempunames);
                })
                .catch(function() {
                    console.log("This shouldn't happen");
                })
            console.log("updated")
            user = getCurrUser();
            setUsername(user.username);
            setFirstName(user.first_name);
            setLastName(user.last_name);
            setLanguage(user.language);
            setIsEnglish(user.language === "en");
            setIsSpanish(user.language == "sp");
        }, [])
    )

    //success alerts
    function createUpdatedAlert(title: string, body: string) {
        Alert.alert(
        title,
        body,
        [
            { text: "OK", onPress: () => onCancel()}
            
        ],
        { cancelable: false }
    )};

    //error allerts
    function createErrorAlert (title: string, body: string) {
        Alert.alert(
        title,
        body,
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
                    createErrorAlert(i18n.t('UserSettings.UsernameAlertTitle'), i18n.t('UserSettings.UsernameAlertBody'));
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
                "username": usernm.trim(),
                "first_name": firstName.trim(),
                "last_name": lastName.trim(),
                "id": user.id
            };

            await api.put(apiBaseUrl, payload)
                .then(function(response) {
                    console.log("user updated");
                    setCurrUser(response.data.user);
                })
                .catch(function(response) {
                    console.log("user cannot be updated");
                    createErrorAlert(i18n.t('UserSettings.UserAlertTitle'), i18n.t('UserSettings.UserAlertBody'));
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
                    changeLocaleLanguage(user.language);
                })
                .catch(function() {
                    console.log("user does not exist");
                    createErrorAlert(i18n.t('UserSettings.UserAlertTitle'), i18n.t('UserSettings.UserAlertBody'));
                    return;
                })

            for (var j = 0; j < unameList.length; j++) {
                if (unameList[j] == user.username) {
                    unameList[j] = usernm.trim();
                    setUnameList(unameList);
                }
            }
            user.username = usernm.trim();
            //success message
            setUsername(usernm.trim());
            setFirstName(firstName.trim());
            setLastName(lastName.trim());
            setCurrentPassword("");
            setNewPassword1("");
            setNewPassword2("");
            setInnerModal(false);
            setModal(false);
            showMessage({
                message: i18n.t("UserSettings.SuccessBannerTitle"),
                description: i18n.t("UserSettings.SuccessBannerBody"),
                type: "success",
                textStyle: styles.notif,
                titleStyle: styles.notiftitle
            });

            await changeLocaleLanguage(language);
            await forceUpdate();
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
                createErrorAlert(i18n.t('UserSettings.PasswordAlertTitle'), i18n.t('UserSettings.PasswordAlertBody'));
                setCurrentPassword("");
            })
    }

    //set new password
    const getNewPassword = () => {
        if(newPassword1 === newPassword2) {
            if( (newPassword1.length < 6) || (newPassword1.length > 20) ) {
                createErrorAlert(i18n.t('UserSettings.PassLengthTitle'), i18n.t('UserSettings.PassLengthBody'));
                setNewPassword1("");
                setNewPassword2("");
                return;
            }


            let apiBaseURL: string="/api/users/updatepassword";
            let payload: object={
                "id":user.id,
                "password":newPassword1
            };

            api.put(apiBaseURL, payload)
                .then(function() {
                    setCurrentPassword("");
                    setNewPassword1("");
                    setNewPassword2("");
                    setInnerModal(false);
                    setModal(false);
                    showMessage({
                        message: i18n.t("UserSettings.SuccessBannerTitle"),
                        description: i18n.t("UserSettings.PassBannerBody"),
                        type: "success",
                        textStyle: styles.notif,
                        titleStyle: styles.notiftitle
                    });

                    
                })
                .catch(function() {
                    console.log("This shouldn't happen");
                })
        } else {
            createErrorAlert(i18n.t('UserSettings.MatchPassAlertTitle'), i18n.t('UserSettings.MatchPassAlertBody'));
            setNewPassword1("");
            setNewPassword2("");
        }
    }

    //change language to Spanish
    const changeToSpanish = () => {
        setIsSpanish(true);
        setIsEnglish(false);
        setLanguage("sp");
    }

    //change language to English
    const changeToEnglish = () => {
        setIsEnglish(true);
        setIsSpanish(false);
        setLanguage("en");
    }

    function hasErrors(field: string) {
        return field.trim() == ""
    }

    function unameError(field: string) {

        if(field.trim() === "") {
            uString=i18n.t("UserSettings.Required")

            return true;
        }
        if(field.trim() !== user.username) {
            for (var i = 0; i < unameList.length; i++) {
                if(unameList[i] === usernm) {
                    uString=i18n.t("UserSettings.UsernameAlertTitle");
                    return true;
                }
            }
        }

        return false;
    }

    function fnameError(field: string) {
        if(field.trim() === "") {
            fString = i18n.t("UserSettings.Required");
            return true;
        }
        return false;
    }

    function lnameError(field: string) {
        if(field.trim() === "") {
            lString = i18n.t("UserSettings.Required");
            return true;
        }
        return false;
    }

    if (!isLoaded) {
        return <AppLoading/>; 
    } else {
        return (
        <View style={{flex: 1}}>
            <Header {...props} name={i18n.t('UserSettings.Header')} type="md-menu"/>
            <KeyboardAwareScrollView
                style={styles.keyboardscroll}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container}
                scrollEnabled={true}>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>{i18n.t('UserSettings.Header')}</Label>
                    <TextInput
                        label={i18n.t('UserSettings.FName')}
                        value={firstName}
                        error={fnameError(firstName)}
                        mode={'outlined'}
                        style={styles.input}
                        theme={theme}
                        onChangeText={text => setFirstName(text)}/>
                    <HelperText
                        type="error"
                        visible={fnameError(firstName)}
                        style={styles.helper}
                        theme={theme}
                        >
                        {fString}
                    </HelperText>
                    <TextInput
                        label={i18n.t('UserSettings.LName')}
                        value={lastName}
                        error={lnameError(lastName)}
                        mode={'outlined'}
                        style={styles.input}
                        theme={theme}
                        onChangeText={text => setLastName(text)}/>
                    <HelperText
                        type="error"
                        visible={lnameError(lastName)}
                        style={styles.helper}
                        theme={theme}
                        >
                        {lString}
                    </HelperText>
                    <TextInput
                        label={i18n.t('UserSettings.Username')}
                        value={usernm}
                        error={unameError(usernm)}
                        mode={'outlined'}
                        style={styles.input}
                        theme={theme}
                        onChangeText={text => setUsername(text)}/>
                    <HelperText
                        type="error"
                        visible={unameError(usernm)}
                        style={styles.helper}
                        theme={theme}
                        >
                        {uString}
                    </HelperText>
                    <Item style={styles.label} disabled={true}>
                        <Label style={styles.field}>{i18n.t('UserSettings.Language')}</Label>
                        <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} disabled={true} />
                    </Item>
                    <ListItem>
                    <CheckBox checked={isSpanish} onPress={() => changeToSpanish()} color="#00BFFF"/>
                        <Body>
                            <Label style={styles.language}>{i18n.t('UserSettings.Spanish')}</Label>
                        </Body>
                    </ListItem>
                    <ListItem>
                        <CheckBox checked={isEnglish} onPress={() => changeToEnglish()} color="#00BFFF"/>
                        <Body>
                            <Label style={styles.language}>{i18n.t('UserSettings.English')}</Label>
                        </Body>
                    </ListItem>
                    <Button title={i18n.t('UserSettings.Update')} titleStyle={styles.button} containerStyle={styles.buttonWrapper} buttonStyle={styles.greenButton} onPress={() => onUpdate()} disabled={(unameError(usernm) || fnameError(firstName) || lnameError(lastName))} disabledStyle={styles.grayButton} disabledTitleStyle={styles.button} />
                    <Button title={i18n.t('UserSettings.ChangePass')} titleStyle={styles.button} containerStyle={styles.buttonWrapper} buttonStyle={styles.blueButton} onPress={() => changePassword()} />
                    <View style={styles.container}>
                        <Modal visible={showModal}>
                            <View style={styles.container}>
                                <Form style={styles.form}>
                                    <View>
                                        <Label style={styles.promptLabel}>{i18n.t('UserSettings.PassPrompt')}</Label>
                                        <Item style={styles.label} disabled={true}>
                                            <Input style={styles.field} placeholder={i18n.t('UserSettings.CurrentPass')} secureTextEntry={secureText} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setCurrentPassword(text)} value={currentPassword}/>
                                            <Icon type="FontAwesome" name={eye} onPress={() => setSecureText(!secureText)} /> 
                                        </Item>
                                        <Button title={i18n.t('UserSettings.Submit')} titleStyle={styles.button} buttonStyle={styles.greenButton} containerStyle={styles.buttonWrapper} disabled={currentPassword==""} disabledStyle={styles.grayButton} disabledTitleStyle={styles.button} onPress={() => checkCurrentPassword()} />
                                        <Button title={i18n.t('UserSettings.Cancel')} titleStyle={styles.button} buttonStyle={styles.redButton} containerStyle={styles.buttonWrapper} onPress={() => onCancel()} />
                                        <Modal visible={showInnerModal}>
                                            <View style={styles.container}>
                                                <Form style={styles.form}>
                                                    <Label style={styles.promptLabel}>{i18n.t('UserSettings.NewPassPrompt')}</Label>
                                                    <Item style={styles.label} disabled={true}>
                                                        <Input style={styles.field} placeholder={i18n.t('UserSettings.NewPass')} secureTextEntry={secureText2} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setNewPassword1(text)} value={newPassword1} />
                                                        <Icon type="FontAwesome" name={eye2} onPress={() => setSecureText2(!secureText2)} /> 
                                                    </Item>
                                                    <Item style={styles.label} disabled={true}>
                                                        <Input style={styles.field} placeholder={i18n.t('UserSettings.NewPass')} secureTextEntry={secureText3} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setNewPassword2(text)} value={newPassword2}/>
                                                        <Icon type="FontAwesome" name={eye3} onPress={() => setSecureText3(!secureText3)} /> 
                                                    </Item>
                                                    <Button title={i18n.t('UserSettings.Confirm')} titleStyle={styles.button} containerStyle={styles.buttonWrapper} buttonStyle={styles.greenButton} disabled={newPassword1=="" || newPassword2==""} disabledTitleStyle={styles.button} disabledStyle={styles.grayButton} onPress={() => getNewPassword()} />
                                                    <Button title={i18n.t('UserSettings.Cancel')} titleStyle={styles.button} containerStyle={styles.buttonWrapper} buttonStyle={styles.redButton} onPress={() => onCancel()} />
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
            </KeyboardAwareScrollView>
        </View>
    );
}}
