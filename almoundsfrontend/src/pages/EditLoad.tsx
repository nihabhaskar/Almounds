import React, { useState } from 'react';
import { Form, Input, Item, Label, Button, ListItem, CheckBox, Body } from 'native-base';
import { View, Text, Alert, Modal, ScrollView, SafeAreaView, Dimensions, StyleSheet } from 'react-native';
import { Dropdown } from 'react-native-material-dropdown';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import api from '../conf';
import Header from '../components/Header';
import { useFocusEffect } from '@react-navigation/native';
import Spinner from 'react-native-loading-spinner-overlay';
import { TextInput, DefaultTheme, HelperText } from 'react-native-paper';
import { showMessage, hideMessage } from "react-native-flash-message";
import { useFonts } from '@use-expo/font';
import { AppLoading } from 'expo';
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
    button: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
    },
    container2: {
        marginTop: '10%',
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        paddingBottom: '20%',
    },
    container3: {
        marginTop: '5%',
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        paddingBottom: '20%',
    },
    container4: {
        marginTop: '-10%',
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        paddingBottom: '20%',
    },
    container: {
        flex: 1,
        marginTop: '-10%',
        backgroundColor: '#fff',
        alignItems: 'center',
        paddingBottom: '20%',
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
        marginTop: 0.0075 * height,
    },
    text2: {
        fontFamily: 'Quicksand-Medium',
        color: '#adaaaa',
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
        paddingBottom: 0.01 * height,
    },
    addContainer: {
        width: "85%",
        height: "8%",
        backgroundColor: "#24E03A",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
    },
    disabledContainer: {
        width: "85%",
        height: "8%",
        backgroundColor: "#B3B3B3",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
    },
    addContainer2: {
        width: "85%",
        height: "8%",
        backgroundColor: "#24E03A",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginTop: .02 * height,
    },
    disabledContainer2: {
        width: "85%",
        height: "8%",
        backgroundColor: "#B3B3B3",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginTop: .02 * height,
    },
    addCancel: {
        width: "85%",
        height: "8%",
        backgroundColor: "#E03024",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginTop: .02 * height,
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
        fontFamily: 'Quicksand-Medium',
        color: '#adaaaa',
    },
    language2: {
        paddingLeft: 0.04 * width,
        fontFamily: 'Quicksand-Medium',
    },
    label2: {
        alignSelf: 'center',
        width: "104%",
        fontFamily: "Quicksand-Medium",
      },
      spinnerTextStyle: {
        color: '#FFF'
      },
  });

export default function EditLoad(props) { 

    const [error1, setError1] = useState(true);
    const [error2, setError2] = useState(true);
    const [error3, setError3] = useState(true);
    const [error4, setError4] = useState(true);
    const [error5, setError5] = useState(true);
    const [firstHuller, setFirstHuller] = useState(true);
    const [firstLicense, setFirstLicense] = useState(true);
    const [firstWeight, setfirstWeight] = useState(true);
    const [firstFinalWeight, setFirstFinalWeight] = useState(true);
    const [grower, setGrower] = useState(props.route.params.loadToEdit.grower);
    const [almondType, setAlmondType] = useState(props.route.params.loadToEdit.almond_type);
    const [field, setField] = useState(props.route.params.loadToEdit.field);
    const [handler, setHandler] = useState(props.route.params.loadToEdit.handler);
    const [license, setLicense] = useState(props.route.params.loadToEdit.license_plate);
    const [textInitialWeight, setTextInitialWeight] = useState(props.route.params.loadToEdit.initial_weight.toString());
    const [textFinalWeight, setTextFinalWeight] = useState(props.route.params.loadToEdit.final_weight.toString());
    const [inshell, setInshell] = useState(props.route.params.loadToEdit.inshell);
    const [outshell, setOutshell] = useState(!inshell);
    const [hullerTicket, setHullerTicket] = useState(props.route.params.loadToEdit.huller_ticket);
    const [growerData, setGrowerData] = useState([]);
    const [fieldData, setFieldData] = useState([]);
    const [handlerData, setHandlerData] = useState([]);
    const [almondTypeData, setAlmondTypeData] = useState([]);
    const [showModal, setModal] = useState(false);
    const [IDS, setIDS] = useState([]);
    const [spinner, setSpinner] = useState(false);
    const [isLoaded] = useFonts(customFonts);

    let originalTICKET = props.route.params.loadToEdit.huller_ticket;
    let liString = "";
    let wString = "";
    let fString = "";
    let hString="";

    // For language
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language);

    let shell = "";
    if(inshell) {
        shell = "Inshell";
    }
    else {
        shell = "Meats";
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
        }, [])
    );

    const onUpdate  = () => {
        setModal(true);
    }

    const newGrower = () => {
        Alert.prompt(
            i18n.t('EditLoad.NewGrower'),
            i18n.t('EditLoad.NewGrowerSub'),
            [
              {
                text: "Cancel",
                onPress: () => console.log("Cancel Pressed"),
                style: "cancel"
              },
              {
                text: "Add",
                onPress: (text) => changeGrower(text)
              }
            ],
          );
    }

    const newVariety = () => {
        Alert.prompt(
            i18n.t('EditLoad.NewVariety'),
            i18n.t('EditLoad.NewVarietySub'),
            [
              {
                text: "Cancel",
                onPress: () => console.log("Cancel Pressed"),
                style: "cancel"
              },
              {
                text: "Add",
                onPress: (text) => changeAlmondType(text)
              }
            ],
          );
    }

    const newField = () => {
        Alert.prompt(
            i18n.t('EditLoad.Newfield'),
            i18n.t('EditLoad.NewFieldSub'),
            [
              {
                text: "Cancel",
                onPress: () => console.log("Cancel Pressed"),
                style: "cancel"
              },
              {
                text: "Add",
                onPress: (text) => changeField(text)
              }
            ],
          );
    }

    const newHandler = () => {
        Alert.prompt(
            i18n.t('EditLoad.NewH'),
            i18n.t('EditLoad.NewHSub'),
            [
              {
                text: "Cancel",
                onPress: () => console.log("Cancel Pressed"),
                style: "cancel"
              },
              {
                text: "Add",
                onPress: (text) => changeHandler(text)
              }
            ],
          );
    }

    async function update_load () {
        setSpinner(true);
        
        let apiBaseUrl: string = '/api/loads/updateload';

        let payload : object = {
            "license_plate": license,
            "almond_type": almondType,
            "grower": grower,
            "field": field,
            "huller_ticket": hullerTicket,
            "initial_weight": parseFloat(textInitialWeight),
            "final_weight": parseFloat(textFinalWeight),
            "is_dropped_off": props.route.params.loadToEdit.is_dropped_off,
            "inshell": inshell,
            "handler": handler,
            "user_id": props.route.params.loadToEdit.assigned_to,
            "load_id": props.route.params.loadToEdit.loadinfo_id,
            "cell_id": props.route.params.loadToEdit.cell,
        };

        await api.put(apiBaseUrl, payload)
            .then( function(response) {
                console.log("Load is updated.");
            })
            .catch(function(error) {
                console.log("Load was not updated.");
                
            })

        if(props.route.params.loadToEdit.is_dropped_off) {
            props.navigation.navigate('Edit Prior Loads');
            showMessage({
                message: i18n.t('EditLoad.Success'),
                description: i18n.t('EditLoad.TheFLoad') +  props.route.params.loadToEdit.huller_ticket + i18n.t('EditLoad.hasBeen'),
                type: "success"
            });
        }
        else {
            props.navigation.navigate('Edit Current Loads');
            showMessage({
                message: i18n.t('EditLoad.Success'),
                description: i18n.t('EditLoad.TheULoad') + props.route.params.loadToEdit.huller_ticket + i18n.t('EditLoad.hasBeen'),
                type: "success"
            });
        }

        setLicense('');
        setAlmondType('');
        setGrower('');
        setField('')
        setHullerTicket('');
        setTextInitialWeight('');
        setTextFinalWeight('');
        setInshell(false);
        setOutshell(false);
        setHandler('');
        shell="";

        setSpinner(false);
        setModal(false);

    }

    const changeShell = (type) => {
        if (type === "Meats") {
            shell = i18n.t('EnterNewTruck.Outshell');
            setInshell(false);
            setOutshell(true);
        } else {
            setOutshell(false);
            setInshell(true);
            shell = i18n.t('EnterNewTruck.Inshell');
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
        setTextInitialWeight(text);
        setfirstWeight(false);
        setError1(false);
    }

    function changeFWeight(text) {
        setTextFinalWeight(text);
        setFirstFinalWeight(false);
        setError1(false);
    }


    function hasErrors(field: string) {
        if(firstHuller) {
            return false;
        }

        for (var i = 0; i < IDS.length; i++) {
            if(IDS[i] === hullerTicket && hullerTicket != originalTICKET) {
                hString=i18n.t('EditLoad.HullerExists');
                return true;
            }
        }

        if(field == "") {
            hString=i18n.t('EditLoad.RequiredField');
            return true;
        }

        return false;
    }

    function hasErrorLicense(field: string) {
        if(firstLicense) {
            return false;
        }
        else if(field == "") {
            liString=i18n.t('EditLoad.RequiredField');
            return true;
        }
        else if(field.length < 2 || field.length > 8) {
            liString=i18n.t('EditLoad.ValidLicense');
            return true;
        }
        return false;
    }

    function hasErrorWeight(field: string) {
        if(firstWeight) {
            return false;
        }
        else if (field === "") {
            wString=i18n.t('EditLoad.RequiredField');
            return true;
        }
        for(var i = 0; i < field.length; i++) {
            if(isNaN(parseFloat(field[i]))) {
                wString=i18n.t('EditLoad.WMustBeNumber');
                return true;
            }
        }
        if(field === "0") {
            wString=i18n.t('EditLoad.NotZero');
            return true;
        }
        return false;
    }

    function hasErrorFWeight(field: string) {
        if(firstFinalWeight) {
            return false;
        }
        else if (field === "") {
            fString=i18n.t('EditLoad.RequiredField');
            return true;
        }
        for(var i = 0; i < field.length; i++) {
            if(isNaN(parseFloat(field[i]))) {
                fString=i18n.t('EditLoad.FMustBeNumber');
                return true;
            }
        }
        if(parseFloat(textInitialWeight) < parseFloat(field)) {
            fString=i18n.t('EditLoad.GreaterF');
            return true;
        }
        return false;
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

    if (!isLoaded) {
        return <AppLoading/>
    } else {
        if(props.route.params.loadToEdit.is_dropped_off) {
            return (
                <View style={{flex: 1}}>
                <Header {...props} name={i18n.t('EditLoad.EditFinal')} type="md-arrow-round-back"/>
                <KeyboardAwareScrollView
                    style={{ backgroundColor: '#ffffff' }}
                    resetScrollToCoords={{ x: 0, y: 0 }}
                    contentContainerStyle={styles.container4}
                    scrollEnabled={true}>
                    <Form style={styles.form}>
                        <Label style={styles.titleLabel}>{i18n.t('EditLoad.Edit_Load')}</Label>
                        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 1.5 * height}}>
                            <Item style={styles.input} disabled={true}>
                                <Label style={styles.text2}>{i18n.t('EditLoad.Grower')}</Label>
                                <Input style={styles.text2} value={grower} disabled={true} />
                            </Item>
                            <Item style={styles.input} disabled={true}>
                                <Label style={styles.text2}>{i18n.t('EditLoad.Handler')}</Label>
                                <Input style={styles.text2} value={handler} disabled={true} />
                            </Item>
                            <Item style={styles.input} disabled={true}>
                                <Label style={styles.text2}>{i18n.t('EditLoad.Variety')}</Label>
                                <Input style={styles.text2} value={almondType} disabled={true} />
                            </Item>
                            <Item style={styles.input} disabled={true}>
                                <Label style={styles.text2}>{i18n.t('EditLoad.Field')}</Label>
                                <Input style={styles.text2} value={field} disabled={true} />
                            </Item>
                            <Item style={styles.input} disabled={true}>
                                <Label style={styles.text2}>{i18n.t('EditLoad.ShellType')}</Label>
                                <Input style={styles.text2} value={shell} disabled={true} />
                            </Item>
                            <Item style={styles.input} disabled={true}>
                                <Label style={styles.text2}>{i18n.t('EditLoad.InitialWeight')}</Label>
                                <Input style={styles.text2} value={textInitialWeight} disabled={true} />
                            </Item>
                            <View style={styles.outer}>
                                <View style={styles.pane}>
                                    <ListItem>
                                    <CheckBox disabled={true} checked={outshell} onPress={() => changeShell("Meats")} color="#D3D3D3"/>
                                        <Body>
                                            <Label style={styles.language}>{i18n.t('EditLoad.Outshell')}</Label>
                                        </Body>
                                    </ListItem>
                                    </View>
                                    <View style={styles.pane}>
                                    <ListItem>
                                        <CheckBox disabled={true} checked={inshell} onPress={() => changeShell("Inshell")} color="#D3D3D3"/>
                                        <Body>
                                            <Label style={styles.language}>{i18n.t('EditLoad.Inshell')}</Label>
                                        </Body>
                                    </ListItem>
                                </View>
                            </View>
                            <TextInput
                                label={i18n.t('EditLoad.HullerTicket')}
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
                                label={i18n.t('EditLoad.License')}
                                value={license}
                                error={hasErrorLicense(license)}
                                mode={'outlined'}
                                style={styles.input}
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
                                label={i18n.t('EditLoad.FinalW')}
                                value={textFinalWeight}
                                error={hasErrorFWeight(textFinalWeight)}
                                mode={'outlined'}
                                style={styles.input}
                                theme={theme}
                                onChangeText={text => changeFWeight(text)}/>
                            <HelperText
                                type="error"
                                visible={hasErrorFWeight(textFinalWeight)}
                                style={styles.helper}
                                theme={theme}>
                                {fString}
                            </HelperText>
                            <Button style={ (error1 || hasErrors(hullerTicket) || hasErrorFWeight(textFinalWeight) || hasErrorLicense(license)) ? styles.disabledContainer : styles.addContainer} onPress={() => onUpdate()} disabled={(error1 || hasErrorLicense(license))}>
                                <Text style={styles.button}>{i18n.t('EditLoad.UpdateFLoad')}</Text>
                            </Button>
                        </ScrollView>
                    </Form>
                    <View style={styles.container}>
                    <Modal visible={showModal}>
                            <Spinner
                                visible={spinner}
                                textContent={i18n.t('EditLoad.Updating')}
                                textStyle={styles.spinnerTextStyle}
                            />
                            <View style={{flex: 1}}>
                                <View style={styles.container3}>
                                    <Form style={styles.form}>
                                            <Label style={styles.titleLabel}>{i18n.t('EditLoad.Confirm')}</Label>
                                            <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: height}}>
                                            <Item style={styles.input} disabled={true}>
                                                <Label style={styles.text}>{i18n.t('EditLoad.Grower')}</Label>
                                                <Input style={styles.text} placeholder={grower} disabled={true} />
                                            </Item>
                                            <Item style={styles.input} disabled={true}>
                                                <Label style={styles.text}>{i18n.t('EditLoad.Handler')}</Label>
                                                <Input style={styles.text} placeholder={handler} disabled={true} />
                                            </Item>
                                            <Item style={styles.input} disabled={true}>
                                                <Label style={styles.text}>{i18n.t('EditLoad.Variety')}</Label>
                                                <Input style={styles.text} placeholder={almondType} disabled={true} />
                                            </Item>
                                            <Item style={styles.input} disabled={true}>
                                                <Label style={styles.text}>{i18n.t('EditLoad.Field')}</Label>
                                                <Input style={styles.text} placeholder={field} disabled={true} />
                                            </Item>
                                            <Item style={styles.input} disabled={true}>
                                                <Label style={styles.text}>{i18n.t('EditLoad.ShellType')}</Label>
                                                <Input style={styles.text} placeholder={shell} disabled={true} />
                                            </Item>
                                            <Item style={styles.input} disabled={true}>
                                                <Label style={styles.text}>{i18n.t('EditLoad.HullerTicket1')}</Label>
                                                <Input style={styles.text} placeholder={hullerTicket} disabled={true} />
                                            </Item>
                                            <Item style={styles.input} disabled={true}>
                                                <Label style={styles.text}>{i18n.t('EditLoad.License1')}</Label>
                                                <Input style={styles.text} placeholder={license} disabled={true} />
                                            </Item>
                                            <Item style={styles.input} disabled={true}>
                                                <Label style={styles.text}>{i18n.t('EditLoad.InitialWeight1')}</Label>
                                                <Input style={styles.text} placeholder={textInitialWeight} disabled={true} />
                                            </Item>
                                            <Item style={styles.input} disabled={true}>
                                                <Label style={styles.text}>{i18n.t('EditLoad.FinalW1')}</Label>
                                                <Input style={styles.text} placeholder={textFinalWeight} disabled={true} />
                                            </Item>
                                            <Button style={styles.addContainer2} onPress={() => update_load()} >
                                                <Text style={styles.button}>{i18n.t('EditLoad.UpdateLoad')}</Text>
                                            </Button>
                                            <Button style={styles.addCancel} onPress={() => setModal(false)} >
                                                <Text style={styles.button}>{i18n.t('EditLoad.Cancel')}</Text>
                                            </Button>
                                        </ScrollView>
                                    </Form>
                                </View>
                            </View>
                        </Modal>
                        </View>
                </KeyboardAwareScrollView>
            </View>
            );
        }
        else {
            return (
                <View style={{flex: 1}}>
                <Header {...props} name={i18n.t('EditLoad.EditUnassigned')} type="md-arrow-round-back"/>
                <KeyboardAwareScrollView
                    style={{ backgroundColor: '#ffffff' }}
                    resetScrollToCoords={{ x: 0, y: 0 }}
                    contentContainerStyle={styles.container}
                    scrollEnabled={true}>
                    <Form style={styles.form}>
                        <Label style={styles.titleLabel}>{i18n.t('EditLoad.Edit_Load')}</Label>
                        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: height}}>
                        <View style={styles.outer}>
                            <View style={styles.pane2}>
                            <Dropdown style={styles.label2} value={grower} labelTextStyle={styles.text} itemTextStyle={styles.text} label={i18n.t('EditLoad.Grower1')} data={growerData} onChangeText={(value) => changeGrower(value)} />
                            </View>
                            <View style={styles.pane3}>
                                    <Icon name='plus-circle' type='material-community' color='#00BFFF' onPress={() => newGrower()} />
                            </View>
                        </View>
                        <View style={styles.outer}>
                            <View style={styles.pane2}>
                                <Dropdown style={styles.label2} value={handler} labelTextStyle={styles.text} itemTextStyle={styles.text} label={i18n.t('EditLoad.Handler1')} data={handlerData} onChangeText={(value) => changeHandler(value)} />
                            </View>
                            <View style={styles.pane3}>
                                    <Icon name='plus-circle' type='material-community' color='#00BFFF' onPress={() => newHandler()} />
                            </View>
                        </View>
                        <View style={styles.outer}>
                            <View style={styles.pane2}>
                                <Dropdown style={styles.label2} value={almondType} labelTextStyle={styles.text} itemTextStyle={styles.text} label={i18n.t('EditLoad.Variety1')} data={almondTypeData} onChangeText={(value) => changeAlmondType(value)} />
                            </View>
                            <View style={styles.pane3}>
                                    <Icon name='plus-circle' type='material-community' color='#00BFFF' onPress={() => newVariety()} />
                            </View>
                        </View>
                        <View style={styles.outer}>
                            <View style={styles.pane2}>
                                    <Dropdown style={styles.label2} value={field} labelTextStyle={styles.text} itemTextStyle={styles.text} label={i18n.t('EditLoad.Field1')} data={fieldData} onChangeText={(value) => changeField(value)} />
                            </View>
                            <View style={styles.pane3}>
                                    <Icon name='plus-circle' type='material-community' color='#00BFFF' onPress={() => newField()} />
                            </View>
                        </View><View style={styles.outer}>
                                <View style={styles.pane}>
                                <ListItem>
                                <CheckBox checked={outshell} onPress={() => changeShell("Meats")} color="#00BFFF"/>
                                    <Body>
                                        <Label style={styles.language2}>{i18n.t('EditLoad.Outshell')}</Label>
                                    </Body>
                                </ListItem>
                                </View>
                                <View style={styles.pane}>
                                <ListItem>
                                    <CheckBox checked={inshell} onPress={() => changeShell("inshell")} color="#00BFFF"/>
                                    <Body>
                                        <Label style={styles.language2}>{i18n.t('EditLoad.Inshell')}</Label>
                                    </Body>
                                </ListItem>
                                </View>
                            </View>
                            <TextInput
                                label={i18n.t('EditLoad.HullerTicket')}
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
                                label={i18n.t('EditLoad.License')}
                                value={license}
                                error={hasErrorLicense(license)}
                                mode={'outlined'}
                                style={styles.input}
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
                                label={i18n.t('EditLoad.InitialWeight')}
                                value={textInitialWeight}
                                error={hasErrorWeight(textInitialWeight)}
                                mode={'outlined'}
                                style={styles.input}
                                theme={theme}
                                onChangeText={text => changeWeight(text)}/>
                            <HelperText
                                type="error"
                                visible={hasErrorWeight(textInitialWeight)}
                                style={styles.helper}
                                theme={theme}>
                                {wString}
                            </HelperText>
                            <Button style={((error1 && error2 && error3 && error4 && error5)|| hasErrors(hullerTicket) || hasErrorWeight(textInitialWeight) || hasErrorLicense(license)) ? styles.disabledContainer : styles.addContainer} disabled={((error1 && error2 && error3 && error4 && error5)|| hasErrors(hullerTicket) || hasErrorWeight(textInitialWeight) || hasErrorLicense(license))} onPress={() => onUpdate()} >
                                <Text style={styles.button}>{i18n.t('EditLoad.UpdateULoad')}</Text>
                            </Button>
                            </ScrollView>
                            <Modal visible={showModal}>
                            <Spinner
                                visible={spinner}
                                textContent={i18n.t('EditLoad.Updating')}
                                textStyle={styles.spinnerTextStyle}
                            />
                            <View style={{flex: 1}}>
                                <View style={styles.container2}>
                                    <Form style={styles.form}>
                                            <Label style={styles.titleLabel}>{i18n.t('EditLoad.Confirm')}</Label>
                                            <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: .6 * height}}>
                                            <Item style={styles.input} disabled={true}>
                                                <Label style={styles.text}>{i18n.t('EditLoad.Grower')}</Label>
                                                <Input style={styles.text} placeholder={grower} disabled={true} />
                                            </Item>
                                            <Item style={styles.input} disabled={true}>
                                                <Label style={styles.text}>{i18n.t('EditLoad.Handler')}</Label>
                                                <Input style={styles.text} placeholder={handler} disabled={true} />
                                            </Item>
                                            <Item style={styles.input} disabled={true}>
                                                <Label style={styles.text}>{i18n.t('EditLoad.Variety')}</Label>
                                                <Input style={styles.text} placeholder={almondType} disabled={true} />
                                            </Item>
                                            <Item style={styles.input} disabled={true}>
                                                <Label style={styles.text}>{i18n.t('EditLoad.Field')}</Label>
                                                <Input style={styles.text} placeholder={field} disabled={true} />
                                            </Item>
                                            <Item style={styles.input} disabled={true}>
                                                <Label style={styles.text}>{i18n.t('EditLoad.ShellType')}</Label>
                                                <Input style={styles.text} placeholder={shell} disabled={true} />
                                            </Item>
                                            <Item style={styles.input} disabled={true}>
                                                <Label style={styles.text}>{i18n.t('EditLoad.HullerTicket1')}</Label>
                                                <Input style={styles.text} placeholder={hullerTicket} disabled={true} />
                                            </Item>
                                            <Item style={styles.input} disabled={true}>
                                                <Label style={styles.text}>{i18n.t('EditLoad.License1')}</Label>
                                                <Input style={styles.text} placeholder={license} disabled={true} />
                                            </Item>
                                            <Item style={styles.input} disabled={true}>
                                                <Label style={styles.text}>{i18n.t('EditLoad.InitialWeight1')}</Label>
                                                <Input style={styles.text} placeholder={textInitialWeight} disabled={true} />
                                            </Item>
                                            <Button style={styles.addContainer2} onPress={() => update_load()} >
                                                <Text style={styles.button}>{i18n.t('EditLoad.UpdateLoad')}</Text>
                                            </Button>
                                            <Button style={styles.addCancel} onPress={() => setModal(false)} >
                                                <Text style={styles.button}>{i18n.t('EditLoad.Cancel')}</Text>
                                            </Button>
                                        </ScrollView>
                                    </Form>
                                </View>
                            </View>
                        </Modal>
                    </Form>
                </KeyboardAwareScrollView>
            </View>
            );
        }
    };
}