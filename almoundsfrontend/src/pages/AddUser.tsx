import React, {useState} from 'react';
import { Form, Input, Item, Label, Button, CheckBox, Body, ListItem } from 'native-base';
import { View, Text, Modal, Alert, StyleSheet, Dimensions} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { TextInput, DefaultTheme, HelperText } from 'react-native-paper';
import api from '../conf';
import { useFonts } from '@use-expo/font';
import { AppLoading } from 'expo';
import Header from '../components/Header';
import { AuthContext } from '../navigation/context';
import i18n, { changeLocaleLanguage } from '../locales/translations';
import { showMessage, hideMessage } from "react-native-flash-message";
import { useFocusEffect } from '@react-navigation/native';

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
    'Quicksand-SemiBold': require('../../assets/fonts/Quicksand-SemiBold.ttf'),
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
    fontFamily: 'Quicksand-Bold',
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
    fontFamily: "Quicksand-SemiBold",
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


// Error strings
let unameString = "";
let fnameString = "";
let lnameString = "";

export default function AddUser(props) { 
    //current user information
    const { getCurrUser } = React.useContext(AuthContext);
    let curruser = getCurrUser();
    changeLocaleLanguage(curruser.language);
    const [isLoaded] = useFonts(customFonts);

    const [user, setUser] = useState("");
    const [password, setPass] = useState("");
    const [firstname, setFirstName] = useState("");
    const [lastname, setLastName] = useState("");
    const [language, setLanguage] = useState("en");
    const [languageString, setLanguageString] = useState("English");
    const [role, setRole] = useState("admin");
    const [isSelected, setSelection] = useState(false);
    const [isAdmin, setIsAdmin] = useState(true);
    const [isSacler, setIsScaler] = useState(false);
    const [isEscort, setIsEscort] = useState(false);
    const [showModal, setModal] = useState(false);
    const [unameList, setUNameList] = useState([]);


    // Error booleans
    const [firstUName, setFirstUname] = useState(true)
    const [firstFName, setFirstFName] = useState(true)
    const [firstLName, setFirstLName] = useState(true)
    const [missingPass, setMissingPass] = useState(false);
    const [passString, setPassString] = useState("");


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
        setMissingPass(false);
        setPassString("");
        let password = generate()
        setPass(password);
    }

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
            
        if(error === 0 ) {

            if ( password === '') {
                error = 1;
                setMissingPass(true);
                setPassString('This is a required field.');
            }

            if (error === 0) {
                setMissingPass(false);
                setModal(true)
            }  
        }
    }

    function hasErrorUName(field: string) {
        if(firstUName) {
            return false;
        } else {
            if ( user === '') {
                unameString="This is a required field."
                return true;
            } 
            else {
                for (var i = 0; i < unameList.length; i++) {
                    if(unameList[i] === user) {
                        unameString="Username already exists";
                        return true;
                    }
                }
            }
            return false;
        }
    }

    function hasErrorFName(field: string) {
        if(firstFName) {
            return false;
        } else {
            if ( firstname === '') {
                fnameString="This is a required field."
                return true;
            } 
            return false;
        }
    }

    function hasErrorLName(field: string) {
        if(firstLName) {
            return false;
        } else {
            if ( lastname === '') {
                lnameString="This is a required field."
                return true;
            } 
            return false;
        }
    }

    function closeModal() {
        setModal(false);
    }

    const enterUName = (text: string) => {
        setUser(text);
        setFirstUname(false);
    }
    const enterFName = (text: string) => {
        setFirstName(text);
        setFirstFName(false);
    }
    const enterLName = (text: string) => {
        setLastName(text);
        setFirstLName(false);
    }

    function onSubmit () {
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

        showMessage({
            message: "User Creation Success",
            description: "New user " + user + " was created.",
            type: "success"
        });
        
        setUser('');
        setPass('');
        setFirstName('');
        setLastName('');
        setLanguage('en');
        setRole('admin');
        setModal(false);
        props.navigation.navigate('Manage Users');
    }

    if (!isLoaded) {
        return <AppLoading/>; 
    } else {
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
                        <TextInput
                            label={i18n.t('AddUser.Username')}
                            value={user}
                            error={hasErrorUName(user)}
                            mode={'outlined'}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => enterUName(text)}/>
                        <HelperText
                            type="error"
                            visible={hasErrorUName(user)}
                            style={styles.text}
                            theme={theme}
                            >
                            {unameString}
                        </HelperText>
                        <TextInput
                            label={i18n.t('AddUser.FName')}
                            value={firstname}
                            error={hasErrorFName(firstname)}
                            mode={'outlined'}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => enterFName(text)}/>
                        <HelperText
                            type="error"
                            visible={hasErrorFName(firstname)}
                            style={styles.text}
                            theme={theme}
                            >
                            {fnameString}
                        </HelperText>
                        <TextInput
                            label={i18n.t('AddUser.LName')}
                            value={lastname}
                            error={hasErrorLName(lastname)}
                            mode={'outlined'}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => enterLName(text)}/>
                        <HelperText
                            type="error"
                            visible={hasErrorLName(lastname)}
                            style={styles.text}
                            theme={theme}
                            >
                            {lnameString}
                        </HelperText>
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
                    <Button style={styles.blueButton} onPress={() => generatePassword()} >
                            <Text style={styles.button}>{i18n.t('AddUser.GenPass')}</Text>
                    </Button>
                    <Item style={styles.label} disabled={true}>
                            <Label style={styles.field}>{i18n.t('AddUser.GendPass')}</Label>
                            <Input style={styles.text} placeholder="" returnKeyType="done" autoCapitalize="none" editable={false} value={password} autoCorrect={false} />
                            <HelperText
                                type="error"
                                visible={missingPass}
                                style={styles.text}
                                theme={theme}
                                >
                                {passString}
                            </HelperText>
                    </Item>
                    <Button style={(hasErrorUName(user) || hasErrorFName(firstname) || hasErrorLName(lastname) || firstUName || firstLName || firstFName) ? styles.grayButton : styles.greenButton} disabled={(hasErrorUName(user) || hasErrorFName(firstname) || hasErrorLName(lastname) || firstUName || firstLName || firstFName)} onPress={() => openModal()} >
                            <Text style={styles.button}>{i18n.t('AddUser.AddUser')}</Text>
                    </Button>  
                </Form>
                <View style={styles.container}>
                    <Modal visible={showModal}>
                        <View style={styles.container}>
                            <Form style={styles.form}>
                                <View>
                                    <Label style={styles.modalLabel}>{i18n.t('AddUser.ConfirmTitle')}</Label>
                                        <Item style={styles.listlabel} disabled={true}>
                                            <Label style={styles.field}>{i18n.t('AddUser.Username')}</Label>
                                            <Input placeholder={user} disabled={true} />
                                        </Item>
                                        <Item style={styles.listlabel} disabled={true}>
                                            <Label style={styles.field}>{i18n.t('AddUser.FName')}</Label>
                                            <Input placeholder={firstname} disabled={true} />
                                        </Item>
                                        <Item style={styles.listlabel} disabled={true}>
                                            <Label style={styles.field}>{i18n.t('AddUser.LName')}</Label>
                                            <Input placeholder={lastname} disabled={true} />
                                        </Item>
                                        <Item style={styles.listlabel} disabled={true}>
                                            <Label style={styles.field}>{i18n.t('AddUser.Password')}</Label>
                                            <Input placeholder={password} disabled={true} />
                                        </Item>
                                        <Item style={styles.listlabel} disabled={true}>
                                            <Label style={styles.field}>{i18n.t('AddUser.Language')}</Label>
                                            <Input placeholder={languageString} disabled={true} />
                                        </Item>
                                        <Item style={styles.listlabel} disabled={true}>
                                            <Label style={styles.field}>{i18n.t('AddUser.Role')}</Label>
                                            <Input placeholder={role} disabled={true} />
                                        </Item>
                                    <Button style={styles.greenButton} onPress={() => onSubmit()} >
                                        <Text style={styles.button}>{i18n.t('AddUser.Submit')}</Text>
                                    </Button>
                                </View>
                                <Text></Text>
                                <Button style={styles.redButton} onPress={() => closeModal()} >
                                    <Text style={styles.button}>{i18n.t('AddUser.Cancel')}</Text>
                                </Button>
                            </Form>
                        </View>
                    </Modal>
                </View>
            </KeyboardAwareScrollView>
        </View>
    );
}};