import React, {useState} from 'react';
import { Form, Input, Item, Label, Button, CheckBox, Body, ListItem } from 'native-base';
import { View, Text, Modal, Alert, StyleSheet, Dimensions} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import api from '../conf';
import Header from '../components/Header';
import { AuthContext } from '../navigation/context';
import i18n, { changeLocaleLanguage } from '../locales/translations';

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

export const styles = StyleSheet.create({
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

export default function AddUser(props) { 
    //current user information
    const { getCurrUser } = React.useContext(AuthContext);
    let curruser = getCurrUser();
    changeLocaleLanguage(curruser.language);

    const [user, setUser] = useState("");
    const [password, setPass] = useState("");
    const [firstname, setFirstName] = useState("");
    const [lastname, setLastName] = useState("");
    const [language, setLanguage] = useState("en");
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
      i18n.t('AddUser.ErrorAlertTitle'),
      i18n.t('AddUser.ErrorAlertBody'),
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
        setLanguage("sp")
    }

    function changeToEnglish () {
        setSelection(false);
        setLanguage("en");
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


    function onSubmit () {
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
                Alert.alert("Username already used", "Please pick a new username")
            })

        setUser('');
        setPass('');
        setFirstName('');
        setLastName('');
        setLanguage('en');
        setRole('admin');
    }

    return (
        <View style={styles.topview}>
            <Header {...props} name={i18n.t('AddUser.Header')} type="md-arrow-round-back"/>
            <KeyboardAwareScrollView
                style={styles.keyboardscroll}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container}
                scrollEnabled={true}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>{i18n.t('AddUser.Header')}</Label>
                    <View>
                    <Item style={styles.label} disabled={true}>
                            <Label style={styles.field}>{i18n.t('AddUser.Username')}</Label>
                            <Input style={styles.text} value={user} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setUser(text)} />
                        </Item>
                        <Item style={styles.label} disabled={true}>
                            <Label style={styles.field}>{i18n.t('AddUser.FName')}</Label>
                            <Input style={styles.text} value={firstname} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setFirstName(text)} />
                        </Item>
                        <Item style={styles.label} disabled={true}>
                            <Label style={styles.field}>{i18n.t('AddUser.LName')}</Label>
                            <Input style={styles.text} value={lastname} returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLastName(text)} />
                        </Item>
                    </View>
                    <View style={styles.outer}>
                        <View style={styles.pane}>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>{i18n.t('AddUser.Role')}</Label>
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
                                <Label style={styles.field}>{i18n.t('AddUser.Language')}</Label>
                                <Input returnKeyType="done" autoCapitalize="none" autoCorrect={false} disabled={true} />
                            </Item>
                            <ListItem>
                                <CheckBox checked={!isSelected} onPress={(event) => changeToEnglish()} color="#00BFFF"/>
                                <Body>
                                    <Label style={styles.language}>{i18n.t('AddUser.English')}</Label>
                                </Body>
                            </ListItem>
                            <ListItem>
                            <CheckBox checked={isSelected} onPress={(event) => changeToSpanish()} color="#00BFFF"/>
                                <Body>
                                    <Label style={styles.language}>{i18n.t('AddUser.Spanish')}</Label>
                                </Body>
                            </ListItem>
                        </View>
                    </View>
                    <Button style={styles.buttonCont} onPress={() => generatePassword()} >
                            <Text style={styles.button}>{i18n.t('AddUser.GenPass')}</Text>
                    </Button>
                    <Item style={styles.label} disabled={true}>
                            <Label style={styles.field}>{i18n.t('AddUser.GendPass')}</Label>
                            <Input style={styles.text} placeholder="" returnKeyType="done" autoCapitalize="none" editable={false} value={password} autoCorrect={false} />
                    </Item>
                    <Button style={styles.buttonCont} onPress={() => openModal()} >
                            <Text style={styles.button}>{i18n.t('AddUser.AddUser')}</Text>
                    </Button>  
                </Form>
                <View style={styles.container}>
                    <Modal visible={showModal}>
                        <View style={styles.container}>
                            <Form style={styles.form}>
                                <View>
                                    <Label style={styles.modalLabel}>{i18n.t('AddUser.ConfirmTitle')}</Label>
                                    <Text style={styles.modalText}>{i18n.t('AddUser.Username')} <Text style={styles.text}>{user}</Text></Text>
                                    <Text style={styles.modalText}>{i18n.t('AddUser.FName')} <Text style={styles.text}>{firstname}</Text></Text>
                                    <Text style={styles.modalText}>{i18n.t('AddUser.LName')} <Text style={styles.text}>{lastname}</Text></Text>
                                    <Text style={styles.modalText}>{i18n.t('AddUser.Password')} <Text style={styles.text}>{password}</Text></Text>
                                    <Text style={styles.modalText}>{i18n.t('AddUser.Language')} <Text style={styles.text}>{language}</Text></Text>
                                    <Text style={styles.modalText}>{i18n.t('AddUser.Role')} <Text style={styles.text}>{role}</Text></Text>
                                    <Button style={styles.buttonCont} onPress={() => onSubmit()} >
                                        <Text style={styles.button}>{i18n.t('AddUser.Submit')}</Text>
                                    </Button>
                                </View>
                                <Text></Text>
                                <Button style={styles.buttonCont} onPress={() => closeModal()} >
                                    <Text style={styles.button}>{i18n.t('AddUser.Cancel')}</Text>
                                </Button>
                            </Form>
                        </View>
                    </Modal>
                </View>
            </KeyboardAwareScrollView>
        </View>
    );
};