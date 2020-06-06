import React, { useState } from 'react';
import {useFonts} from '@use-expo/font';
import { Form, Input, Item, Label, ListItem, CheckBox, Body } from 'native-base';
import { View, Text, Alert, Modal, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { Dropdown } from 'react-native-material-dropdown';
import { Button } from 'react-native-elements';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import api from '../conf';
import Header from '../components/Header';
import { useFocusEffect } from '@react-navigation/native';
import { TextInput, DefaultTheme, HelperText } from 'react-native-paper';
import { showMessage, hideMessage } from "react-native-flash-message";
import i18n, {changeLocaleLanguage} from '../locales/translations';
import { AuthContext } from '../navigation/context';
import { Icon } from 'react-native-elements';

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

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

const styles = StyleSheet.create({
    addButton: {
        backgroundColor: "#24E056",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    greyButton: {
        backgroundColor: "#B3B3B3",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    cancelButton: {
        backgroundColor: "#EB2E00",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    buttonWrapper: {
        marginTop: '7%',
    },
    buttonText: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        color: "#FFFFFF",
    },
    buttonRow: {
        width: "90%",
        alignSelf: 'center',
        justifyContent: "flex-end",
    },
    container2: {
        marginTop: '-12%',
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
    },
    container: {
        marginTop: '10%',
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
    },
    form: {
        backgroundColor: "#fff",
        position: 'absolute',
        paddingTop: '15%',
        width: "90%",
    },
    input: {
        alignSelf: 'flex-end',
        justifyContent: 'center',
        width: "100%",
        backgroundColor: "#FFFFFF",
        flex: 1,
        marginTop: 0.01 * height,
    },
    input2: {
        alignSelf: 'flex-end',
        width: "100%",
    },
    input1: {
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
    text: {
        fontFamily: 'Quicksand-Medium',
    },
    titleLabel: {
        alignSelf: 'center',
        fontSize: 0.13 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        paddingBottom: -1 * width,
    },
    outer: {
        flexDirection: 'row',
    },
    pane: {
        width: '50%',
    },
    pane2: {
        width: '90%',
    },
    pane3: {
        width: '15%',
        paddingTop: "10%"
    },
    language: {
        paddingLeft: 0.04 * width,
        fontFamily: "Quicksand-Medium",
    },
    label2: {
        alignSelf: 'center',
        width: "90%",
        fontFamily: "Quicksand-Medium",
    },
    icon: {
        marginLeft: .83 * width,
    },
    notif: {
        fontFamily: "Quicksand-Medium"
    },
    notiftitle: {
      fontFamily: "Quicksand-Bold"
    }
  });


export default function TruckInfo(props) {
    const [isLoaded] = useFonts(customFonts);
    const [error1, setError1] = useState(true);
    const [error2, setError2] = useState(true);
    const [error3, setError3] = useState(true);
    const [error4, setError4] = useState(true);
    const [error5, setError5] = useState(true);
    const [firstHuller, setFirstHuller] = useState(true);
    const [firstLicense, setFirstLicense] = useState(true);
    const [firstWeight, setfirstWeight] = useState(true);
    const [grower, setGrower] = useState('');
    const [almondType, setAlmondType] = useState('');
    const [field, setField] = useState('');
    const [handler, setHandler] = useState('');
    const [license, setLicense] = useState('');
    const [textWeight, setTextWeight] = useState('');
    const [outshell, setOutshell] = useState(true);
    const [inshell, setInshell] = useState(false);
    const [hullerTicket, setHullerTicket] = useState('');
    const [growerData, setGrowerData] = useState([]);
    const [fieldData, setFieldData] = useState([]);
    const [handlerData, setHandlerData] = useState([]);
    const [almondTypeData, setAlmondTypeData] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [IDS, setIDS] = useState([]);
    const [shell, setShell] = useState(i18n.t('EnterNewTruck.Outshell'));

    // For language
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language);

    let liString = "";
    let wString = "";
    let hString="";

    const createAlert = (title: string, body: string) =>
    Alert.alert(
        title, 
        body,
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

    const newGrower = () => {
        Alert.prompt(
            i18n.t('EnterNewTruck.NewGrower'),
            i18n.t('EnterNewTruck.NewGrowerSub'),
            [
                {
                    text: i18n.t('EnterNewTruck.Add'),
                    onPress: (text) => changeGrower(text.trim())
                },
              {
                text: i18n.t('EnterNewTruck.Cancel'),
                onPress: () => console.log("Cancel Pressed"),
              },
            ],
          );
    }

    const newVariety = () => {
        Alert.prompt(
            i18n.t('EnterNewTruck.NewVariety'),
            i18n.t('EnterNewTruck.NewVarietySub'),
            [
              {
                text: i18n.t('EnterNewTruck.Add'),
                onPress: (text) => changeAlmondType(text.trim())
              },
              {
                text: i18n.t('EnterNewTruck.Cancel'),
                onPress: () => console.log("Cancel Pressed"),
              }
            ]
          );
    }

    const newField = () => {
        Alert.prompt(
            i18n.t('EnterNewTruck.NewField'),
            i18n.t('EnterNewTruck.NewFieldSub'),
            [
              {
                text: i18n.t('EnterNewTruck.Add'),
                onPress: (text) => changeField(text.trim())
              },
              {
                text: i18n.t('EnterNewTruck.Cancel'),
                onPress: () => console.log("Cancel Pressed"),
              }
            ]
          );
    }

    const newHandler = () => {
        Alert.prompt(
            i18n.t('EnterNewTruck.NewH'),
            i18n.t('EnterNewTruck.NewHSub'),
            [
              {
                text: i18n.t('EnterNewTruck.Add'),
                onPress: (text) => changeHandler(text.trim())
              },
              {
                text: i18n.t('EnterNewTruck.Cancel'),
                onPress: () => console.log("Cancel Pressed"),
              },

            ],
          );
    }

    useFocusEffect(
        React.useCallback(() => {
            let apiBaseUrl: string = '/api/loads/getallloads';
            let newGrowers = [];
            let growing = [];
            let newFields = [];
            let fielding = [];
            let newHandlers = [];
            let handling = [];
            let newAlmonds = [];
            let almonding = [];
            let hullerIDS = [];
            api.get(apiBaseUrl)
            .then(
            function(response) {
                for (var i = 0; i < response.data.loads.length; i++) {
                    if(!(growing.includes(response.data.loads[i].grower))) {
                        newGrowers.push({value: response.data.loads[i].grower});
                        growing.push(response.data.loads[i].grower);
                    }
                    if(!(fielding.includes(response.data.loads[i].field))) {
                        newFields.push({value: response.data.loads[i].field});
                        fielding.push(response.data.loads[i].field);
                    }
                    if(!(handling.includes(response.data.loads[i].handler))) {
                        newHandlers.push({value: response.data.loads[i].handler});
                        handling.push(response.data.loads[i].handler);
                    }
                    if(!(almonding.includes(response.data.loads[i].almond_type))) {
                        newAlmonds.push({value: response.data.loads[i].almond_type});
                        almonding.push(response.data.loads[i].almond_type);
                    }
                    hullerIDS.push(response.data.loads[i].huller_ticket);
                }
                setGrowerData(newGrowers.sort((a,b) => a.value.toString().toLowerCase().toString().localeCompare(b.value.toLowerCase().toString())))
                setFieldData(newFields.sort((a,b) => a.value.toString().toLowerCase().toString().localeCompare(b.value.toLowerCase().toString())));
                setHandlerData(newHandlers.sort((a,b) => a.value.toString().toLowerCase().toString().localeCompare(b.value.toLowerCase().toString())));
                setAlmondTypeData(newAlmonds.sort((a,b) => a.value.toString().toLowerCase().toString().localeCompare(b.value.toLowerCase().toString())));
                setIDS(hullerIDS);
            })
            .catch(function() {
                console.log("This shouldn't happen");
            })
        }, [])
    );

    const checks = () => {
        if(grower === "" || almondType === "" || handler === "" || field === "") {
            createAlert(i18n.t('EnterNewTruck.FieldsMissing'), i18n.t('EnterNewTruck.EmptyFields'));
            return;
        }

        setShowModal(true);
    }

    const onSubmit = () => {

        let apiBaseUrl: string = '/api/loads/createload';

        let payload : object = {
            "license_plate": license,
            "almond_type": almondType,
            "grower": grower,
            "field": field,
            "huller_ticket": hullerTicket,
            "initial_weight": parseFloat(textWeight),
            "inshell": inshell,
            "handler": handler
        };

        api.post(apiBaseUrl, payload)
            .then( function(response) {
                console.log("Load is created");
            })
            .catch(function(error) {
                console.log("Load not created");
            })

        setShowModal(false);

        let currTicket = hullerTicket;

        showMessage({
            message: i18n.t('EnterNewTruck.LoadCreated'),
            description: i18n.t('EnterNewTruck.NewLoad') + currTicket + i18n.t('EnterNewTruck.BeenCreated'),
            type: "success",
            textStyle: styles.notif,
            titleStyle: styles.notiftitle
        });

        props.navigation.navigate('Home Navigation');
    }

    const changeShell = (type) => {
        if (type === "Meats") {
            setShell(i18n.t('EnterNewTruck.Outshell'));
            setInshell(false);
            setOutshell(true);
        } else {
            setOutshell(false);
            setInshell(true);
            setShell(i18n.t('EnterNewTruck.Inshell'));
        }
    }

    function changeHuller(text) {
        setHullerTicket(text);
        setFirstHuller(false);
        setError1(false);
    }

    function changeLicense(text) {
        setLicense(text);
        setFirstLicense(false);
        setError1(false);
    }

    function changeWeight(text) {
        setTextWeight(text);
        setfirstWeight(false);
        setError1(false);
    }

    function changeGrower(text) {
        setGrower(text);
        setError5(false);
    }

    function changeHandler(text) {
        setHandler(text);
        setError4(false);
    }

    function changeAlmondType(text) {
        setAlmondType(text);
        setError2(false);
    }

    function changeField(text) {
        setField(text);
        setError3(false);
    }

    

    function hasErrors(field: string) {
        if(firstHuller) {
            return false;
        }

        for (var i = 0; i < IDS.length; i++) {
            if(IDS[i] === hullerTicket) {
                hString=i18n.t('EnterNewTruck.HullerExists');
                return true;
            }
        }

        if(field == "") {
            hString=i18n.t('EnterNewTruck.RequiredField');
            return true;
        }
        return false;
    }

    function hasErrorLicense(field: string) {
        if(firstLicense) {
            return false;
        }
        else if(field == "") {
            liString=i18n.t('EnterNewTruck.RequiredField');
            return true;
        }
        else if(field.length < 2 || field.length > 8) {
            liString=i18n.t('EnterNewTruck.ValidLicense');
            return true;
        }
        return false;
    }

    function hasErrorWeight(field: string) {
        if(firstWeight) {
            return false;
        }
        else if (field === "") {
            wString=i18n.t('EnterNewTruck.RequiredField');
            return true;
        }
        for(var i = 0; i < field.length; i++) {
            if(isNaN(parseFloat(field[i]))) {
                wString=i18n.t('EnterNewTruck.WMustBeNumber');
                return true;
            }
        }
        if(field === "0") {
            wString=i18n.t('EnterNewTruck.NotZero');
            return true;
        }
        return false;
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name={i18n.t('EnterNewTruck.EnterNewLoad')} type="md-menu"/>
            <KeyboardAwareScrollView
                style={{ backgroundColor: '#ffffff' }}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container2}
                scrollEnabled={true}>
                <Form style={styles.form}>
                        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: .1 * height}}>
                        <Label style={styles.titleLabel}>{i18n.t('EnterNewTruck.EnterNewLoad')}</Label>
                        <View style={styles.outer}>
                            <View style={styles.pane2}>
                            <Dropdown style={styles.label2} value={grower} labelTextStyle={styles.text} itemTextStyle={styles.text} label={i18n.t('EnterNewTruck.Grower1')} data={growerData} onChangeText={(value) => changeGrower(value)} />
                            </View>
                            <View style={styles.pane3}>
                                    <Icon name='plus-circle' type='material-community' color='#4DC1F7' onPress={() => newGrower()} />
                            </View>
                        </View>
                        <View style={styles.outer}>
                            <View style={styles.pane2}>
                                <Dropdown style={styles.label2} value={handler} labelTextStyle={styles.text} itemTextStyle={styles.text} label={i18n.t('EnterNewTruck.Handler1')} data={handlerData} onChangeText={(value) => changeHandler(value)} />
                            </View>
                            <View style={styles.pane3}>
                                    <Icon name='plus-circle' type='material-community' color='#4DC1F7' onPress={() => newHandler()} />
                            </View>
                        </View>
                        <View style={styles.outer}>
                            <View style={styles.pane2}>
                                <Dropdown style={styles.label2} value={almondType} labelTextStyle={styles.text} itemTextStyle={styles.text} label={i18n.t('EnterNewTruck.Variety1')} data={almondTypeData} onChangeText={(value) => changeAlmondType(value)} />
                            </View>
                            <View style={styles.pane3}>
                                    <Icon name='plus-circle' type='material-community' color='#4DC1F7' onPress={() => newVariety()} />
                            </View>
                        </View>
                        <View style={styles.outer}>
                            <View style={styles.pane2}>
                                    <Dropdown style={styles.label2} value={field} labelTextStyle={styles.text} itemTextStyle={styles.text} label={i18n.t('EnterNewTruck.Field1')} data={fieldData} onChangeText={(value) => changeField(value)} />
                            </View>
                            <View style={styles.pane3}>
                                    <Icon name='plus-circle' type='material-community' color='#4DC1F7' onPress={() => newField()} />
                            </View>
                        </View>
                        <View style={styles.outer}>
                            <View style={styles.pane}>
                                <ListItem>
                                    <CheckBox checked={outshell} onPress={() => changeShell("Meats")} color="#4DC1F7"/>
                                    <Body>
                                        <Label style={styles.language}>{i18n.t('EnterNewTruck.Outshell')}</Label>
                                    </Body>
                                </ListItem>
                            </View>
                            <View style={styles.pane}>
                                <ListItem>
                                    <CheckBox checked={inshell} onPress={() => changeShell("Inshell")} color="#4DC1F7"/>
                                    <Body>
                                        <Label style={styles.language}>{i18n.t('EnterNewTruck.Inshell')}</Label>
                                    </Body>
                                </ListItem>
                            </View>
                        </View>
                        <TextInput
                            label={i18n.t('EnterNewTruck.HullerTicket')}
                            value={hullerTicket}
                            error={hasErrors(hullerTicket)}
                            mode={'outlined'}
                            style={styles.input}
                            theme={theme}
                            onChangeText={text => changeHuller(text)}/>
                        <HelperText
                            type="error"
                            visible={hasErrors(hullerTicket)}
                            style={styles.helper}
                            theme={theme}>
                            {hString}
                        </HelperText>
                        <TextInput
                            label={i18n.t('EnterNewTruck.License')}
                            value={license}
                            error={hasErrorLicense(license)}
                            mode={'outlined'}
                            style={styles.input1}
                            theme={theme}
                            onChangeText={text => changeLicense(text)}/>
                        <HelperText
                            type="error"
                            visible={hasErrorLicense(license)}
                            style={styles.helper}
                            theme={theme}>
                            {liString}
                        </HelperText>
                        <TextInput
                            label={i18n.t('EnterNewTruck.InitialWeight')}
                            value={textWeight}
                            error={hasErrorWeight(textWeight)}
                            mode={'outlined'}
                            style={styles.input1}
                            theme={theme}
                            onChangeText={text => changeWeight(text)}/>
                        <HelperText
                            type="error"
                            visible={hasErrorWeight(textWeight)}
                            style={styles.helper}
                            theme={theme}>
                            {wString}
                        </HelperText>
                        <View style={styles.buttonRow}>
                            <Button title={i18n.t('EnterNewTruck.CreateLoad')} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.addButton} disabledTitleStyle={styles.buttonText} disabledStyle={styles.greyButton} onPress={() => checks()} disabled={error1 || error2 || error3 || error4 || error5 || hasErrors(hullerTicket) || hasErrorWeight(textWeight) || hasErrorLicense(license) || firstWeight || firstHuller || firstLicense}/>
                        </View>
                        </ScrollView>
                        <Modal visible={showModal}>
                        <View style={{flex: 1}}>
                            <View style={styles.container}>
                                <Form style={styles.form}>
                                    <Label style={styles.titleLabel}>{i18n.t('EnterNewTruck.ConfirmLoad')}</Label>
                                    <Item style={styles.input2} disabled={true}>
                                        <Label style={styles.text}>{i18n.t('EnterNewTruck.Grower')}</Label>
                                        <Input style={styles.text} placeholder={grower} disabled={true} />
                                    </Item>
                                    <Item style={styles.input2} disabled={true}>
                                        <Label style={styles.text}>{i18n.t('EnterNewTruck.Handler')}</Label>
                                        <Input style={styles.text} placeholder={handler} disabled={true} />
                                    </Item>
                                    <Item style={styles.input2} disabled={true}>
                                        <Label style={styles.text}>{i18n.t('EnterNewTruck.Variety')}</Label>
                                        <Input style={styles.text} placeholder={almondType} disabled={true} />
                                    </Item>
                                    <Item style={styles.input2} disabled={true}>
                                        <Label style={styles.text}>{i18n.t('EnterNewTruck.Field')}</Label>
                                        <Input style={styles.text} placeholder={field} disabled={true} />
                                    </Item>
                                    <Item style={styles.input2} disabled={true}>
                                        <Label style={styles.text}>{i18n.t('EnterNewTruck.ShellType')}</Label>
                                        <Input style={styles.text} placeholder={shell} disabled={true} />
                                    </Item>
                                    <Item style={styles.input2} disabled={true}>
                                        <Label style={styles.text}>{i18n.t('EnterNewTruck.HullerTicket1')}</Label>
                                        <Input style={styles.text} placeholder={hullerTicket} disabled={true} />
                                    </Item>
                                    <Item style={styles.input2} disabled={true}>
                                        <Label style={styles.text}>{i18n.t('EnterNewTruck.License1')}</Label>
                                        <Input style={styles.text} placeholder={license} disabled={true} />
                                    </Item>
                                    <Item style={styles.input2} disabled={true}>
                                        <Label style={styles.text}>{i18n.t('EnterNewTruck.InitialWeight1')}</Label>
                                        <Input style={styles.text} placeholder={textWeight} disabled={true} />
                                    </Item>
                                    <View style={styles.buttonRow}>
                                        <Button title={i18n.t('EnterNewTruck.CreateLoad')} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.addButton} onPress={() => onSubmit()} />
                                        <Button title={i18n.t('EnterNewTruck.Cancel')} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.cancelButton} onPress={() => setShowModal(false)} />
                                    </View>
                                    </Form>
                            </View>
                        </View>
                    </Modal>
                </Form>
            </KeyboardAwareScrollView>
        </View>
    );
}