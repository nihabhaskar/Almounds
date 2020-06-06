import React, {useState} from 'react';
import { Form, Input, Item, Label, CheckBox, Body, ListItem } from 'native-base';
import { View, Text, Modal, Alert, Dimensions, StyleSheet, ScrollView, I18nManager} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Button } from "react-native-elements";
import Spinner from 'react-native-loading-spinner-overlay';
import api from '../conf';
import Header from '../components/Header';
import { useFonts } from '@use-expo/font';
import { AppLoading } from 'expo';
import { TextInput, DefaultTheme, HelperText } from 'react-native-paper';
import { showMessage, hideMessage } from "react-native-flash-message";
import { useFocusEffect } from '@react-navigation/native';
import i18n from '../locales/translations';

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

const styles = StyleSheet.create({
  topview: {
    flex:1
  },
  keyboardscroll: {
    backgroundColor: '#ffffff'
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '-5%',
  },
  field: {
    fontWeight: "bold",
    fontFamily: 'Quicksand-SemiBold',
  },
  form: {
    backgroundColor: "#fff",
    width: "90%",
    alignSelf: 'center',
    position: 'absolute',
    justifyContent: 'space-between',
  },
  button: {
    fontSize: 0.05 * width,
    fontFamily: "Quicksand-Bold",
    textAlign: 'center',
    color: "#FFFFFF",
  },
  modalText: {
    alignSelf: 'center',
    fontSize: 0.05 * width,
    fontFamily: "Quicksand-Medium",
    fontWeight: "bold",
    bottom: "2%"
  },
  modalLabel: {
    alignSelf: 'center',
    fontSize: 0.10 * width,
    fontFamily: "Quicksand-Bold",
    fontWeight: "500",
    bottom: "5%"
  },
  buttonRow: {
    flexDirection: 'row',
    width: "50%",
  },
  label: {
    alignSelf: 'flex-end',
    justifyContent: 'center',
    width: "100%",
  },
  language: {
    paddingLeft: 0.04 * width,
    fontFamily: "Quicksand-Medium",
  },
  outer: {
    flexDirection: 'row',
    paddingBottom: '5%',
  },
  pane: {
    width: '50%',
  },
  pane1: {
    width: '50%',
  },
  text: {
    fontFamily: 'Quicksand-Medium',
    fontWeight: 'normal',
  },
  titleLabel: {
    alignSelf: 'center',
    fontSize: 0.13 * width,
    fontFamily: "Quicksand-Bold",
    fontWeight: "500",
    bottom: "2%"
  },
  input: {
    alignSelf: 'flex-end',
    justifyContent: 'center',
    width: "100%",
    backgroundColor: "#FFFFFF",
    flex: 1,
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
  listlabel: {
    alignSelf: 'center',
    width: "104%",
    fontFamily: "Quicksand-Medium",
    },
  buttonWrapper: {
    marginTop: "4%",
    },
  value: {
    fontFamily: 'Quicksand-Medium',
    },
  spinnerTextStyle: {
    color: '#FFF',
    fontFamily: 'Quicksand-Medium',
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

export default function EditUser(props) { 

    const [user, setUser] = useState(props.route.params.userToEdit.username);
    const [originalUser, setOriginalUser] = useState(props.route.params.userToEdit.username);
    const [originalName, setOriginalName] = useState(props.route.params.userToEdit.first_name + " " + props.route.params.userToEdit.last_name);
    const [originalFName, setOriginalFName] = useState(props.route.params.userToEdit.first_name);
    const [originalLName, setOriginalLName] = useState(props.route.params.userToEdit.last_name);
    const [originalLanguage, setOriginalLanguage] = useState(props.route.params.userToEdit.language);
    const [originalRole, setOriginalRole] = useState(props.route.params.userToEdit.role);
    const [firstname, setFirstName] = useState(props.route.params.userToEdit.first_name);
    const [lastname, setLastName] = useState(props.route.params.userToEdit.last_name);
    const [language, setLanguage] = useState(props.route.params.userToEdit.language);
    const [languageString, setLanguageString] = useState((props.route.params.userToEdit.language === "sp")?"Spanish":"English");
    const [role, setRole] = useState(props.route.params.userToEdit.role);
    const [isSelected, setSelection] = useState((props.route.params.userToEdit.language === "sp"));
    const [isAdmin, setIsAdmin] = useState((props.route.params.userToEdit.role === "admin"));
    const [isScaler, setIsScaler] = useState((props.route.params.userToEdit.role === "scaler"));
    const [isEscort, setIsEscort] = useState((props.route.params.userToEdit.role === "escort"));
    const [showModal, setModal] = useState(false);
    const [showDelete, setDelete] = useState(false);
    const [isLoaded] = useFonts(customFonts);
    const [unameList, setUNameList] = useState([]);
    const [spinner, setSpinner] = useState(false);

    const [firstUName, setFirstUName] = useState(true)
    const [firstFName, setFirstFName] = useState(true)
    const [firstLName, setFirstLName] = useState(true)
    const [nothingChanged, setNothingChanged] = useState(true);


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
                    setUNameList(tempunames);
            })
            .catch(function() {
                console.log("This shouldn't happen");
            })
            console.log("updated")
        }, [])
    )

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
        setNothingChanged(false);
    }
    
    const createAlert = (title: string, body: string) =>
    Alert.alert(
      title,
      body,
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

    function changeToSpanish () {
        setSelection(true);
        setLanguage("sp");
        setLanguageString(i18n.t("EditUser.Spanish"));
        setNothingChanged(false);
    }

    function changeToEnglish () {
        setSelection(false);
        setLanguage("en");
        setLanguageString(i18n.t("EditUser.English"));
        setNothingChanged(false);
    }

    async function openModal() {
        let error = 0;
        
        if (error === 0) {
            setModal(true)
        }  
    }

    function closeModal() {
        setModal(false);
    }


    async function onSubmit () {
        setSpinner(true);
        let apiBaseUrl: string = '/api/users/updateuser';

        let payload : object = {
            "role": role.trim(),
            "first_name": firstname.trim(),
            "last_name": lastname.trim(),
            "username": user.trim(),
            "id": props.route.params.userToEdit.id
        };
        
        await api.put(apiBaseUrl, payload)
            .then( function(response) {
                console.log("User is updated");
            })
            .catch(function(error) {
                console.log("User does not exist");
            })

        if (props.route.params.userToEdit.language !== language) {
            let apiLanguageUrl: string = '/api/users/updatelanguage';
            let languagePayload: object = {
                "language": language,
                "id": props.route.params.userToEdit.id
            }
            await api.put(apiLanguageUrl, languagePayload)
                .then( function(response) {
                    console.log("User's language is updated");
                })
                .catch(function(error) {
                    console.log("User does not exist");
                })
        }

        showMessage({
            message: i18n.t("EditUser.SuccessBannerTitle"),
            description: i18n.t("EditUser.SuccessBannerBody") + user.trim() + i18n.t("EditUser.SuccessBannerBody2"),
            type: "success",
            textStyle: styles.notif,
            titleStyle: styles.notiftitle
        });

        props.navigation.navigate('Manage Users');
    }

    const onDelete = () => {
        setDelete(true);
    }

    const deleteUser = async () => {
        setSpinner(true);
        let apiBaseUrl: string = '/api/users/deleteuser';
        let payload : object = {
            "id": props.route.params.userToEdit.id
        };
        await api.post(apiBaseUrl, payload)
        .then(async function () {
            console.log("user deleted")
            let apiLoadUrl: string = '/api/loads/findloadbyuser';
            await api.get(apiLoadUrl, {
                params:{
                    user_id: props.route.params.userToEdit.id
                }
            })
            .then(async function(response) {
                let apiDeleteUrl: string = '/api/loads/canceldropoff';
                let deletePayload : object = {
                    "id": response.data.load.loadinfo_id
                };
                await api.put(apiDeleteUrl, deletePayload)
                .then(function() {
                    console.log("User is unassigned from loads");
                })
                .catch(function() {
                    console.log("Failed unassign");
                })
            })
            .catch(function() {
                console.log("User is unassigned from loads")
            })
        }).catch(function() {
            console.log("user is not deleted")
        })

        showMessage({
            message: i18n.t("EditUser.Success"),
            description: i18n.t("EditUser.SuccessBannerBody") + user + i18n.t("EditUser.DeletedBannerBody"),
            type: "success",
            textStyle: styles.notif,
            titleStyle: styles.notiftitle
        });

        setNothingChanged(true);
        props.navigation.navigate('Edit Users');
    }

    // Entering text functions
    const enterUName = (text: string) => {
        setUser(text);
        setFirstUName(false);
        setNothingChanged(false);
    }
    const enterFName = (text: string) => {
        setFirstName(text);
        setFirstFName(false);
        setNothingChanged(false);
    }
    const enterLName = (text: string) => {
        setLastName(text);
        setFirstLName(false);
        setNothingChanged(false);
    }


    function unameError(field: string) {
        if(field.trim() === "") {
            uString=i18n.t("EditUser.Required")
            return true;
        }
        if(field.trim() !== originalUser) {
            for (var i = 0; i < unameList.length; i++) {
                if(unameList[i].trim() === user) {
                    uString=i18n.t("EditUser.Exists")
                    return true;
                }
            }
        }

        return false;
    }

    function fnameError(field: string) {
        if(field.trim() === "") {
            fString = i18n.t("EditUser.Required")
            return true;
        }
        return false;
    }

    function lnameError(field: string) {
        if(field.trim() === "") {
            lString = i18n.t("EditUser.Required")
            return true;
        }
        return false;
    }

    function hasErrorUnchanged() {
        if (nothingChanged) {
            return false;
        } else {
            if (user.trim() === originalUser && firstname.trim() === originalFName && lastname.trim() === originalLName && language.trim() === originalLanguage && role.trim()=== originalRole) {
                return true;
            }
            return false;
        }
    } 

    if (!isLoaded) {
        return <AppLoading/>; 
    }return (
        <View style={styles.topview}>
            <Header {...props} name={i18n.t("EditUser.Header")} type="md-arrow-round-back"/>
            <KeyboardAwareScrollView
                style={styles.keyboardscroll}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container}
                scrollEnabled={true}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>{i18n.t("EditUser.Header")}</Label>
                    <View>
                        <TextInput
                            label={i18n.t("EditUser.Username")}
                            value={user}
                            error={unameError(user)}
                            mode={'outlined'}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => enterUName(text)}/>
                        <HelperText
                            type="error"
                            visible={unameError(user)}
                            style={styles.text}
                            theme={theme}
                            >
                            {uString}
                        </HelperText>
                        <TextInput
                            label={i18n.t("EditUser.FName")} 
                            value={firstname}
                            error={fnameError(firstname)}
                            mode={'outlined'}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => enterFName(text)}/>
                        <HelperText
                            type="error"
                            visible={fnameError(firstname)}
                            style={styles.text}
                            theme={theme}
                            >
                            {fString}
                        </HelperText>
                        <TextInput
                            label={i18n.t("EditUser.LName")} 
                            value={lastname}
                            error={lnameError(lastname)}
                            mode={'outlined'}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => enterLName(text)}/>
                        <HelperText
                            type="error"
                            visible={lnameError(lastname)}
                            style={styles.text}
                            theme={theme}
                            >
                            {lString}
                        </HelperText>
                        <HelperText
                            type="error"
                            visible={hasErrorUnchanged()}
                            style={styles.text}
                            theme={theme}
                            >
                            {i18n.t("EditUser.MustUpdate")}
                        </HelperText>
                    </View>
                    <View style={styles.outer}>
                        <View style={styles.pane}>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>{i18n.t("EditUser.Role")}</Label>
                                <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} disabled={true} />
                            </Item>
                            <ListItem>
                            <CheckBox checked={isAdmin} onPress={(event) => changeRole("admin")} color="#00BFFF"/>
                                <Body>
                                    <Label style={styles.language}>{i18n.t("EditUser.Admin")}</Label>
                                </Body>
                            </ListItem>
                            <ListItem>
                                <CheckBox checked={isEscort} onPress={(event) => changeRole("escort")} color="#00BFFF"/>
                                <Body>
                                    <Label style={styles.language}>{i18n.t("EditUser.Escort")}</Label>
                                </Body>
                            </ListItem>
                            <ListItem>
                                <CheckBox checked={isScaler} onPress={(event) => changeRole("scaler")} color="#00BFFF"/>
                                <Body>
                                    <Label style={styles.language}>{i18n.t("EditUser.Scaler")}</Label>
                                </Body>
                            </ListItem>
                        </View>
                        <View style={styles.pane1}>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>{i18n.t("EditUser.Language")}</Label>
                                <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} disabled={true} />
                            </Item>
                            <ListItem>
                                <CheckBox checked={!isSelected} onPress={(event) => changeToEnglish()} color="#00BFFF"/>
                                <Body>
                                    <Label style={styles.language}>{i18n.t("EditUser.English")}</Label>
                                </Body>
                            </ListItem>
                            <ListItem>
                            <CheckBox checked={isSelected} onPress={(event) => changeToSpanish()} color="#00BFFF"/>
                                <Body>
                                    <Label style={styles.language}>{i18n.t("EditUser.Spanish")}</Label>
                                </Body>
                            </ListItem>
                        </View>
                    </View>
                    <Button title={i18n.t("EditUser.Update")} titleStyle={styles.button} buttonStyle={styles.greenButton} disabled={(unameError(user) || lnameError(lastname) || fnameError(firstname) || nothingChanged || hasErrorUnchanged())} disabledStyle={styles.grayButton} containerStyle={styles.buttonWrapper} disabledTitleStyle={styles.button} onPress={() => openModal()} />
                    <Button title={i18n.t("EditUser.Delete")}  titleStyle={styles.button} buttonStyle={styles.redButton} containerStyle={styles.buttonWrapper} onPress={() => onDelete()} />
                </Form>
                <View style={styles.container}>
          
                    <Modal visible={showModal}>
                        <View style={styles.container}>
                            <Form style={styles.form}>
                    
                                    <Label style={styles.modalLabel}>{i18n.t("EditUser.ConfirmPrompt")}</Label>
                                    <Item style={styles.listlabel} disabled={true}>
                                            <Label style={styles.field}>{i18n.t("EditUser.Username")}: </Label>
                                            <Input style={styles.value} placeholder={user.trim()} disabled={true} />
                                    </Item>
                                    <Item style={styles.listlabel} disabled={true}>
                                            <Label style={styles.field}>{i18n.t("EditUser.FName")}: </Label>
                                            <Input style={styles.value} placeholder={firstname.trim()} disabled={true} />
                                    </Item>
                                    <Item style={styles.listlabel} disabled={true}>
                                            <Label style={styles.field}>{i18n.t("EditUser.LName")}: </Label>
                                            <Input style={styles.value} placeholder={lastname.trim()} disabled={true} />
                                    </Item>
                                    <Item style={styles.listlabel} disabled={true}>
                                            <Label style={styles.field}>{i18n.t("EditUser.Language")}: </Label>
                                            <Input style={styles.value} placeholder={languageString.trim()} disabled={true} />
                                    </Item>
                                    <Item style={styles.listlabel} disabled={true}>
                                            <Label style={styles.field}>{i18n.t("EditUser.Role")}: </Label>
                                            <Input style={styles.value} placeholder={role.slice(0,1).toUpperCase() + role.slice(1, role.length)} disabled={true} />
                                    </Item>
                                    <Button title={i18n.t("EditUser.Update")} titleStyle={styles.button} buttonStyle={styles.greenButton} containerStyle={styles.buttonWrapper} onPress={() => onSubmit()} />
                              
                      
                                
                                <Button title={i18n.t("EditUser.Cancel")}  titleStyle={styles.button} buttonStyle={styles.redButton} containerStyle={styles.buttonWrapper} onPress={() => closeModal()} />
                                <Spinner
                                    visible={spinner}
                                    textContent={i18n.t("EditUser.Updating")} 
                                    textStyle={styles.spinnerTextStyle}
                                />
                            </Form>
                     
                        </View>
                    
                    </Modal>
                  
                </View>
                <View style={styles.container}>
                    <Modal visible={showDelete}>
         
                        <View style={styles.container}>
                            <Form style={styles.form}>
                                <Label style={styles.modalLabel}>{i18n.t("EditUser.Delete")} {originalName}</Label>
                                <Button title={i18n.t("EditUser.Confirm")} titleStyle={styles.button} buttonStyle={styles.greenButton} containerStyle={styles.buttonWrapper} onPress={() => deleteUser()} />
                                <Button title={i18n.t("EditUser.Cancel")} titleStyle={styles.button} buttonStyle={styles.redButton} containerStyle={styles.buttonWrapper} onPress={() => setDelete(false)} />
                                <Spinner
                                    visible={spinner}
                                    textContent={i18n.t("EditUser.Deleting")}
                                    textStyle={styles.spinnerTextStyle}
                                />
                            </Form>
                        </View>
                     
                    </Modal>
                </View>
            </KeyboardAwareScrollView>
        </View>
    );
};