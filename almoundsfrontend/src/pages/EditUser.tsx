import React, {useState} from 'react';
import { Form, Input, Item, Label, Button, CheckBox, Body, ListItem } from 'native-base';
import { View, Text, Modal, Alert, Dimensions, StyleSheet} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import api from '../conf';
import Header from '../components/Header';
import { useFonts } from '@use-expo/font';
import { AppLoading } from 'expo';
import { TextInput, DefaultTheme, HelperText } from 'react-native-paper';
import { showMessage, hideMessage } from "react-native-flash-message";
import { useFocusEffect } from '@react-navigation/native';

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
    backgroundColor: '#874c16'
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
    fontFamily: 'Quicksand-Medium',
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
    fontFamily: "Quicksand-Medium",
    fontWeight: "500",
    alignItems: 'center',
    textAlign: 'center',
    color: "#fff",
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
        top: "2%",
        width: "100%",
        backgroundColor: "#4DC1F7",
        flexDirection: "row",
        justifyContent: "center",
        borderRadius: .011 * height,
        marginBottom: '1%',
        marginTop: '1%',
    },
    greenButton: {
        top: "2%",
        width: "100%",
        backgroundColor: "#24E056",
        flexDirection: "row",
        justifyContent: "center",
        borderRadius: .011 * height,
        marginBottom: '1%',
        marginTop: '1%',
    },
    redButton: {
        top: "2%",
        width: "100%",
        backgroundColor: "#E03024",
        flexDirection: "row",
        justifyContent: "center",
        borderRadius: .011 * height,
        marginBottom: '1%',
        marginTop: '1%',
    },
    grayButton: {
        top: "2%",
        width: "100%",
        backgroundColor: "#B3B3B3",
        flexDirection: "row",
        justifyContent: "center",
        borderRadius: .011 * height,
        marginBottom: '1%',
        marginTop: '1%',
        },
        listlabel: {
            alignSelf: 'center',
            width: "104%",
            fontFamily: "Quicksand-Medium",
        },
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
    const [firstname, setFirstName] = useState(props.route.params.userToEdit.first_name);
    const [lastname, setLastName] = useState(props.route.params.userToEdit.last_name);
    const [language, setLanguage] = useState(props.route.params.userToEdit.language);
    const [languageString, setLanguageString] = useState((props.route.params.userToEdit.language === "sp")?"Spanish":"English");
    const [role, setRole] = useState(props.route.params.userToEdit.role);
    const [isSelected, setSelection] = useState((props.route.params.userToEdit.language === "sp"));
    const [isAdmin, setIsAdmin] = useState((props.route.params.userToEdit.role === "admin"));
    const [isSacler, setIsScaler] = useState((props.route.params.userToEdit.role === "scaler"));
    const [isEscort, setIsEscort] = useState((props.route.params.userToEdit.role === "escort"));
    const [showModal, setModal] = useState(false);
    const [showDelete, setDelete] = useState(false);
    const [isLoaded] = useFonts(customFonts);
    const [unameList, setUNameList] = useState([]);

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
        setLanguageString("Spanish");
    }

    function changeToEnglish () {
        setSelection(false);
        setLanguage("en");
        setLanguageString("English");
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
        let apiBaseUrl: string = '/api/users/updateuser';

        let payload : object = {
            "role": role,
            "first_name": firstname,
            "last_name": lastname,
            "username": user,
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
            message: "Success!",
            description: "The user: " + user + " has been updated",
            type: "success"
        });

        setUser('');
        setFirstName('');
        setLastName('');
        setLanguage('en');
        setRole('admin');
        setModal(false);

        props.navigation.navigate('Manage Users');
    }

    const onDelete = () => {
        setDelete(true);
    }

    const deleteUser = async () => {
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
            message: "Success!",
            description: "The user " + user + " has been deleted",
            type: "success"
        });

        props.navigation.navigate('Edit Users');
    }

    function unameError(field: string) {
        if(field === "") {
            uString="This field is required."
            return true;
        }
        if(field !== originalUser) {
            for (var i = 0; i < unameList.length; i++) {
                if(unameList[i] === user) {
                    uString="Username already exists";
                    return true;
                }
            }
        }

        return false;
    }

    function fnameError(field: string) {
        if(field === "") {
            fString = "This field is required.";
            return true;
        }
        return false;
    }

    function lnameError(field: string) {
        if(field === "") {
            lString = "This field is required.";
            return true;
        }
        return false;
    }



    if (!isLoaded) {
        return <AppLoading/>; 
    }return (
        <View style={styles.topview}>
            <Header {...props} name="Edit User" type="md-arrow-round-back"/>
            <KeyboardAwareScrollView
                style={styles.keyboardscroll}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container}
                scrollEnabled={true}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Edit User</Label>
                    <View>
                    <TextInput
                            label={"Username:"}
                            value={user}
                            error={unameError(user)}
                            mode={'outlined'}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => setUser(text)}/>
                        <HelperText
                            type="error"
                            visible={unameError(user)}
                            style={styles.text}
                            theme={theme}
                            >
                            {uString}
                    </HelperText>
                    <TextInput
                            label={"First Name:"}
                            value={firstname}
                            error={fnameError(firstname)}
                            mode={'outlined'}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => setFirstName(text)}/>
                        <HelperText
                            type="error"
                            visible={fnameError(firstname)}
                            style={styles.text}
                            theme={theme}
                            >
                            {fString}
                    </HelperText>
                    <TextInput
                            label={"Last Name:"}
                            value={lastname}
                            error={lnameError(lastname)}
                            mode={'outlined'}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => setLastName(text)}/>
                        <HelperText
                            type="error"
                            visible={lnameError(lastname)}
                            style={styles.text}
                            theme={theme}
                            >
                            {lString}
                    </HelperText>
                    </View>
                    <View style={styles.outer}>
                        <View style={styles.pane}>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>Role:</Label>
                                <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} disabled={true} />
                            </Item>
                            <ListItem>
                            <CheckBox checked={isAdmin} onPress={(event) => changeRole("admin")} color="#00BFFF"/>
                                <Body>
                                    <Label style={styles.language}>Admin</Label>
                                </Body>
                            </ListItem>
                            <ListItem>
                                <CheckBox checked={isEscort} onPress={(event) => changeRole("escort")} color="#00BFFF"/>
                                <Body>
                                    <Label style={styles.language}>Escort</Label>
                                </Body>
                            </ListItem>
                            <ListItem>
                                <CheckBox checked={isSacler} onPress={(event) => changeRole("scaler")} color="#00BFFF"/>
                                <Body>
                                    <Label style={styles.language}>Scaler</Label>
                                </Body>
                            </ListItem>
                        </View>
                        <View style={styles.pane1}>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>Language:</Label>
                                <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} disabled={true} />
                            </Item>
                            <ListItem>
                                <CheckBox checked={!isSelected} onPress={(event) => changeToEnglish()} color="#00BFFF"/>
                                <Body>
                                    <Label style={styles.language}>English</Label>
                                </Body>
                            </ListItem>
                            <ListItem>
                            <CheckBox checked={isSelected} onPress={(event) => changeToSpanish()} color="#00BFFF"/>
                                <Body>
                                    <Label style={styles.language}>Spanish</Label>
                                </Body>
                            </ListItem>
                        </View>
                    </View>
                    <Button style={(unameError(user) || lnameError(lastname) || fnameError(firstname) )? styles.grayButton : styles.greenButton} disabled={(unameError(user) || lnameError(lastname) || fnameError(firstname))} onPress={() => openModal()} >
                            <Text style={styles.button}>Update</Text>
                    </Button> 
                    <Button style={styles.redButton} onPress={() => onDelete()} >
                            <Text style={styles.button}>Delete</Text>
                    </Button> 
                </Form>
                <View style={styles.container}>
                    <Modal visible={showModal}>
                        <View style={styles.container}>
                            <Form style={styles.form}>
                                <View>
                                    <Label style={styles.modalLabel}>Confirm New Info</Label>
                                    <Item style={styles.listlabel} disabled={true}>
                                            <Label style={styles.field}>Username: </Label>
                                            <Input placeholder={user} disabled={true} />
                                    </Item>
                                    <Item style={styles.listlabel} disabled={true}>
                                            <Label style={styles.field}>First Name: </Label>
                                            <Input placeholder={firstname} disabled={true} />
                                    </Item>
                                    <Item style={styles.listlabel} disabled={true}>
                                            <Label style={styles.field}>Last Name: </Label>
                                            <Input placeholder={lastname} disabled={true} />
                                    </Item>
                                    <Item style={styles.listlabel} disabled={true}>
                                            <Label style={styles.field}>Language </Label>
                                            <Input placeholder={languageString} disabled={true} />
                                    </Item>
                                    <Item style={styles.listlabel} disabled={true}>
                                            <Label style={styles.field}>Role: </Label>
                                            <Input placeholder={role} disabled={true} />
                                    </Item>
                                    <Button style={styles.greenButton} onPress={() => onSubmit()} >
                                        <Text style={styles.button}>Update</Text>
                                    </Button>
                                </View>
                                <Text></Text>
                                <Button style={styles.redButton} onPress={() => closeModal()} >
                                    <Text style={styles.button}>Cancel</Text>
                                </Button>
                            </Form>
                        </View>
                    </Modal>
                </View>
                <View style={styles.container}>
                    <Modal visible={showDelete}>
                        <View style={styles.container}>
                            <Form style={styles.form}>
                                <View>
                                    <Label style={styles.modalLabel}>Delete {originalName}</Label>
                                    <Button style={styles.greenButton} onPress={() => deleteUser()} >
                                        <Text style={styles.button}>Confirm</Text>
                                    </Button>
                                </View>
                                <Text></Text>
                                <Button style={styles.redButton} onPress={() => setDelete(false)} >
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