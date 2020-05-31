import React, {useState} from 'react';
import { Form, Input, Item, Label, Button, CheckBox, Body, ListItem } from 'native-base';
import { View, Text, Modal, Alert, Dimensions, StyleSheet} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import api from '../conf';
import Header from '../components/Header';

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
  buttonCont: {
      top: "2%",
      width: "100%",
      backgroundColor: "#A8A8A8",
      flexDirection: "row",
      justifyContent: "center",
      borderRadius: .011 * height,
      marginBottom: '1%',
      marginTop: '1%',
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
  }
});

export default function EditUser(props) { 

    const [user, setUser] = useState(props.route.params.userToEdit.username);
    const [originalName, setOriginalName] = useState(props.route.params.userToEdit.first_name + " " + props.route.params.userToEdit.last_name);
    const [firstname, setFirstName] = useState(props.route.params.userToEdit.first_name);
    const [lastname, setLastName] = useState(props.route.params.userToEdit.last_name);
    const [language, setLanguage] = useState(props.route.params.userToEdit.language);
    const [role, setRole] = useState(props.route.params.userToEdit.role);
    const [isSelected, setSelection] = useState((props.route.params.userToEdit.language === "sp"));
    const [isAdmin, setIsAdmin] = useState((props.route.params.userToEdit.role === "admin"));
    const [isSacler, setIsScaler] = useState((props.route.params.userToEdit.role === "scaler"));
    const [isEscort, setIsEscort] = useState((props.route.params.userToEdit.role === "escort"));
    const [showModal, setModal] = useState(false);
    const [showDelete, setDelete] = useState(false);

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
      "Empty Fields",
      "Please make sure all fields are filled in",
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

    function changeToSpanish () {
        setSelection(true);
        setLanguage("spanish")
    }

    function changeToEnglish () {
        setSelection(false);
        setLanguage("english");
    }

    function openModal() {
        if (user === "" || firstname === "" || lastname === "") {
            createAlert()
        } else {
            setModal(true);
        }
    }

    function closeModal() {
        setModal(false);
    }


    async function onSubmit () {
        setModal(false);
        let apiBaseUrl: string = '/api/users/updateuser';
        Alert.alert("Updating", "Please Wait");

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
                    console.log("User's languag is updated");
                })
                .catch(function(error) {
                    console.log("User does not exist");
                })
        }

        setUser('');
        setFirstName('');
        setLastName('');
        setLanguage('english');
        setRole('admin');

        props.navigation.navigate('Edit Users');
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
        props.navigation.navigate('Edit Users');
    }

    return (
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
                    <Item style={styles.label} disabled={true}>
                            <Label style={styles.field}>Username:</Label>
                            <Input style={styles.text} value={user} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setUser(text)} />
                        </Item>
                        <Item style={styles.label} disabled={true}>
                            <Label style={styles.field}>First Name:</Label>
                            <Input style={styles.text} value={firstname} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setFirstName(text)} />
                        </Item>
                        <Item style={styles.label} disabled={true}>
                            <Label style={styles.field}>Last Name:</Label>
                            <Input style={styles.text} value={lastname} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLastName(text)} />
                        </Item>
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
                    <Button style={styles.buttonCont} onPress={() => openModal()} >
                            <Text style={styles.button}>Update</Text>
                    </Button> 
                    <Button style={styles.buttonCont} onPress={() => onDelete()} >
                            <Text style={styles.button}>Delete</Text>
                    </Button> 
                </Form>
                <View style={styles.container}>
                    <Modal visible={showModal}>
                        <View style={styles.container}>
                            <Form style={styles.form}>
                                <View>
                                    <Label style={styles.modalLabel}>Confirm New Info</Label>
                                    <Text style={styles.modalText}>Username: <Text style={styles.text}>{user}</Text></Text>
                                    <Text style={styles.modalText}>First Name: <Text style={styles.text}>{firstname}</Text></Text>
                                    <Text style={styles.modalText}>Last Name: <Text style={styles.text}>{lastname}</Text></Text>
                                    <Text style={styles.modalText}>Language: <Text style={styles.text}>{language}</Text></Text>
                                    <Text style={styles.modalText}>Role: <Text style={styles.text}>{role}</Text></Text>
                                    <Button style={styles.buttonCont} onPress={() => onSubmit()} >
                                        <Text style={styles.button}>Update</Text>
                                    </Button>
                                </View>
                                <Text></Text>
                                <Button style={styles.buttonCont} onPress={() => closeModal()} >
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
                                    <Label style={styles.modalLabel}>Do you want to delete {originalName}?</Label>
                                    <Button style={styles.buttonCont} onPress={() => deleteUser()} >
                                        <Text style={styles.button}>Delete</Text>
                                    </Button>
                                </View>
                                <Text></Text>
                                <Button style={styles.buttonCont} onPress={() => setDelete(false)} >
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