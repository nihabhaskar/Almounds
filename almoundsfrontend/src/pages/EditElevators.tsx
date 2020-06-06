import React, { useState } from 'react';
import { Form, Label, Text, Item } from 'native-base';
import { View, Alert, Modal, StyleSheet, Dimensions } from 'react-native';
import { Dropdown } from 'react-native-material-dropdown';
import Header from '../components/Header';
import { AuthContext } from '../navigation/context';
import i18n, {changeLocaleLanguage} from '../locales/translations';
import { useFocusEffect } from '@react-navigation/native';
import api from '../conf';
import { useFonts } from '@use-expo/font';
import { AppLoading } from 'expo';
import Spinner from 'react-native-loading-spinner-overlay';
import { showMessage, hideMessage } from "react-native-flash-message";
import { Button } from 'react-native-elements';

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    container1: {
        flex: 1,
        width: "95%",
        alignSelf: 'center',
    },
    form: {
          backgroundColor: "#fff",
          width: "90%",
          alignSelf: 'center',
          position: 'absolute',
          bottom: "30%",
    },
    button: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        color: "#FFFFFF",
    },
    buttonCont: {
          top: "70%",
          width: "100%",
          backgroundColor: "#A8A8A8",
          flexDirection: "row",
          justifyContent: "center",
          borderRadius: .011 * height,
    },
    buttonRow: {
        width: "90%",
        alignSelf: 'center',
        justifyContent: "flex-end",
    },
    label: {
        alignSelf: 'center',
        width: "104%",
        fontFamily: "Quicksand-Medium",
    },
    overlay: {
        marginTop:'11%',
    },
    titleLabel: {
        alignSelf: 'center',
        fontSize: 0.12 * width,
        fontFamily: "Quicksand-Bold",
        fontWeight: "500",
        bottom: "13%"
    }, 
    label1: {
        alignSelf: 'center',
        width: "75%",
        textAlign: "center",
        fontSize: 0.1 * width,
        fontFamily: "Quicksand-Bold",
    },
    buttonCont1: {
      backgroundColor: "#24E03A",
      borderRadius: 0.03 * height,
      height: 0.06 * height,
    },
    buttonCont2: {
        backgroundColor: "#4DC1F7",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    buttonCont3: {
        borderRadius: 0.03 * height,
        height: 0.06 * height,
        backgroundColor: "#E03024",
    },
    buttonDisabled: {
        backgroundColor: "#B3B3B3",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    buttonCont4: {
        backgroundColor: "#24E03A",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    buttonCont5: {
        borderRadius: 0.03 * height,
        height: 0.06 * height,
        backgroundColor: "#E03024",
    },
    button1: {
      fontSize: 0.05 * width,
      fontFamily: "Quicksand-Bold",
      fontWeight: "500",
      alignItems: 'center',
      textAlign: 'center',
      color: "#fff",
      width: "90%",
    },
    spinnerTextStyle: {
        color: '#FFF',
        fontFamily: 'Quicksand-Medium',
    },
    buttonWrapper: {
        marginTop: "7%",
    },
});

export default function EditElevators(props) {
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language);
    const [isLoaded] = useFonts(customFonts);
    const [allElevators, setAllElevators] = useState([])
    const [deleteModal, setDeleteModal] = useState(false);
    const [whichDeleted, setWhichDeleted] = useState(-1);
    const [whichDisabled, setWhichDisabled] = useState(-1)
    const [spinner, setSpinner] = useState(false);
    const [spinner1, setSpinner1] = useState(false);
    let { elevatorName } = props.route.params;
    let gridValue = -1;
    let charList = "ABCDEFGHJKLMNOPQRSTUVWXYZ";

    useFocusEffect(
        React.useCallback(() => {
            let apiBaseUrl: string = '/api/elevators/getelevators';
            api.get(apiBaseUrl)
            .then(
            function(response) {
                let elevators = [];
                for (var i = 0; i < response.data.elevators.length; i++) {
                    elevators.push({value: "SR-" + response.data.elevators[i].id, grid_cell: response.data.elevators[i].grid_cell, 
                        is_available: response.data.elevators[i].is_available, is_deleted: response.data.elevators[i].is_deleted, 
                        id: response.data.elevators[i].id })
                }
                elevators.sort((item1, item2) => item1.id < item2.id ? -1 : 1);
                setAllElevators(elevators);

            })
            .catch(function() {
                console.log("This shouldn't happen");
            })
        }, [whichDeleted, whichDisabled])
    );

    const createAlert = () =>
    Alert.alert(
        i18n.t('EditElevators.AlertTitle'),
        i18n.t('EditElevators.AlertBody'),
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

    let beginningElevator = elevatorName ? allElevators.find(item => item.id == elevatorName) : null;
    const [elevator, setElevator] = useState("SR-" + elevatorName);
    const [currElevator, setActiveElevator] = useState(beginningElevator);
    const [elevatorObject, setElevatorObject] = useState(beginningElevator);

    const setCurrElevator = async (text) => {
        setElevatorObject(allElevators.find(item => item.value === text));
        setActiveElevator(allElevators.find(item => item.value === text));
        setElevator(text);
    }

    const onConfirm = async () => {
        if (elevator === "SR-") {
            createAlert();
            return;
        }
        let realElevator = allElevators.find(item => item.value === elevator);
        if (!realElevator.is_available) {
            Alert.alert("Disabled Elevator", "You need to re-enable this elevator to move it");
            return
        }
        let apiBaseUrl1: string = '/api/grid_cells/findgridcellbyid';
        let payload: object = {
            params: {
                id: realElevator.grid_cell,
            }
        };
        await api.get(apiBaseUrl1, payload)
            .then(function(response) {
                gridValue = response.data.grid_cell.grid;
                props.navigation.navigate('Move Elevator', {elevatorName: realElevator, gridId: gridValue});
            })
            .catch(function() {
                console.log("This shouldn't happen");
            })
    }

    const onDisable = () => {
        if (elevator === "SR-") {
            createAlert();
            return;
        }
        setElevatorObject(allElevators.find(item => item.value === elevator));
        reEnable();
    }

    const onDelete = () => {
        if (elevator === "SR-") {
            createAlert();
            return;
        }
        setElevatorObject(allElevators.find(item => item.value === elevator));
        setDeleteModal(true);
    }

    const reEnable = async () => {
        let whichToUse = null
        setSpinner(true);
        if (props.route.params.elevatorUpdate) {
            let apiBaseUrl: string = '/api/elevators/getelevators';
            await api.get(apiBaseUrl)
            .then(
            async function(response) {
                let elevators = [];
                for (var i = 0; i < response.data.elevators.length; i++) {
                    elevators.push({value: "SR-" + response.data.elevators[i].id, grid_cell: response.data.elevators[i].grid_cell, 
                        is_available: response.data.elevators[i].is_available, is_deleted: response.data.elevators[i].is_deleted, 
                        id: response.data.elevators[i].id })
                }
                elevators.sort((item1, item2) => item1.id < item2.id ? -1 : 1);
                setAllElevators(elevators);
                whichToUse = elevators.find(item => item.id == props.route.params.elevatorName);
            })
            .catch(function() {
                console.log("This shouldn't happen");
            })
        } else {
            whichToUse = elevatorObject ? elevatorObject : beginningElevator;
        }
        let usedCell = null;
        let shouldUpdate = 1;
        setSpinner(true);
        if (whichToUse.is_available) {
            let apiCellUrl: string = '/api/grid_cells/findgridcellbyid';
            await api.get(apiCellUrl, { params: {id: whichToUse.grid_cell}})
            .then(async function(response) {
                let apiBlockedUrl: string = '/api/grid_cells/findblockedcellsofgrid';
                await api.get(apiBlockedUrl, { params: { grid: response.data.grid_cell.grid}} )
                .then(async function(response1){
                    let realIndex = -1;
                    let notFound = false;
                    let newArray = response1.data.grid_cells.filter(item => item.grid === response.data.grid_cell.grid);
                    for (var i = 0; i < newArray.length; i++) {
                        realIndex = newArray[i].id;
                        notFound = true
                        for (var j = 0; j < allElevators.length; j++) {
                            if (allElevators[j].grid_cell === newArray[i].id) {
                                notFound = false;
                                break;
                            }
                        }
                        if (notFound) {
                            realIndex = newArray[i].id;
                            usedCell = newArray[i];
                            break;
                        }
                    }
                    if (realIndex === -1 || newArray.length == 0) {
                        Alert.alert("All disabled cells are filled", "Delete a disabled elevator on this grid or move this elevator to another grid temporarily.", 
                            [
                                { text: "OK", onPress: () => setSpinner(false) }
                            ],
                        )
                        shouldUpdate = 0;
                    } else {
                        let apiBaseUrl: string = '/api/elevators/moveelevator'
                        let payload : object = {
                            "grid_cell": realIndex,
                            "id": whichToUse.id
                        };
                        await api.put(apiBaseUrl, payload)
                            .then( function(response) {
                                console.log("Elevator is updated");
                            })
                            .catch(function(error) {
                                console.log("Elevator is not updated");
                            })
                    }
                })
                .catch(function() {
                    console.log("This shouldn't happen");
                })
            })
            .catch(function() {
                console.log("This shouldn't happen");
            })
        };
        if (shouldUpdate) {
            let apiBaseUrl: string = '/api/elevators/updateavailability'
            let payload : object = {
                "is_available": !whichToUse.is_available,
                "id": whichToUse.id
            };
            await api.put(apiBaseUrl, payload)
                .then( function(response) {
                    console.log("Elevator is updated");
                })
                .catch(function(error) {
                    console.log("Elevator is not updated");
                })
            allElevators.find(function(item) {
                if (item.id === whichToUse.id) {
                    item.is_available = !(whichToUse.is_available)
                    whichToUse.is_available = item.is_available;
                    setElevatorObject(item);
                    setActiveElevator(item);
                } else {
                    item.is_available
                }
            });
            setAllElevators(allElevators);
            setWhichDisabled(whichToUse.id)
            setSpinner(false);
            if (!whichToUse.is_available) {
                showMessage({
                    message: "Success",
                    description: "Disabled Elevator "  + whichToUse.value + " and moved to cell " + charList[usedCell.col - 1] + usedCell.row,
                    type: "success"
                });
            } else {
                showMessage({
                    message: "Success",
                    description: "Enabled Elevator " + whichToUse.value,
                    type: "success"
                });
            }
        }
    }

    const realDelete = async () => {
        setSpinner1(true);
        let apiBaseUrl: string = '/api/elevators/deleteelevator';
        let payload : object = {
            "id": elevatorObject.id
        };
        await api.post(apiBaseUrl, payload)
            .then(function(reponse) {
            })
            .catch(function() {
                console.log("Username does not exist");
            })
        setWhichDeleted(elevatorObject.id);
        setElevator("SR-");
        setSpinner1(false);
        setDeleteModal(false);
        setActiveElevator(null)
        beginningElevator = null;
        setElevatorObject(null);
        showMessage({
            message: "Success",
            description: "Deleted Elevator " + elevatorObject.value,
            type: "success"
        });
    } 
    
    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (   
            <View style={{flex: 1}}>
                <Header {...props} name={i18n.t('EditElevators.Header')} type="md-arrow-round-back"/>
                <View style={styles.container}>
                    <Spinner
                        visible={spinner}
                        textContent={i18n.t('EditElevators.Updating')}
                        textStyle={styles.spinnerTextStyle}
                    />
                    <Form style={styles.form}>
                        <Label style={styles.titleLabel}>{i18n.t('EditElevators.Select')}</Label>
                        <View style={styles.container1}>
                            <Dropdown style={styles.label} overlayStyle={styles.overlay} labelTextStyle={styles.label} itemTextStyle={styles.label} value={elevator != "SR-" ? elevator : ""} label={i18n.t('EditElevators.Dropdown')} data={allElevators} onChangeText={(value) => setCurrElevator(value)} />
                        </View>
                        { currElevator ? 
                                currElevator.is_available ?
                                    <Button title={i18n.t('EditElevators.Move')} titleStyle={styles.button} containerStyle={styles.buttonWrapper} buttonStyle={styles.buttonCont1} onPress={() => onConfirm()}/>
                                    :
                                    <Button title={i18n.t('EditElevators.Move')} disabled={true} disabledTitleStyle={styles.button} containerStyle={styles.buttonWrapper} disabledStyle={styles.buttonDisabled} />
                                :  beginningElevator ? 
                                    beginningElevator.is_available ?
                                    <Button title={i18n.t('EditElevators.Move')} titleStyle={styles.button} containerStyle={styles.buttonWrapper} buttonStyle={styles.buttonCont1} onPress={() => onConfirm()}/>
                                    :
                                    <Button title={i18n.t('EditElevators.Move')} disabled={true} disabledTitleStyle={styles.button} containerStyle={styles.buttonWrapper} disabledStyle={styles.buttonDisabled} />
                                :
                                    <Button title={i18n.t('EditElevators.Move')} disabled={true} disabledTitleStyle={styles.button} containerStyle={styles.buttonWrapper} disabledStyle={styles.buttonDisabled} />
                        }
                        { currElevator ? 
                                currElevator.is_available ?
                                    <Button title={i18n.t('EditElevators.Disable')} titleStyle={styles.button} containerStyle={styles.buttonWrapper} buttonStyle={styles.buttonCont2} onPress={() => onDisable()}/>
                                    :
                                    <Button title={i18n.t('EditElevators.Enable')} titleStyle={styles.button} containerStyle={styles.buttonWrapper} buttonStyle={styles.buttonCont2} onPress={() => onDisable()}/>
                                :  beginningElevator ? 
                                    beginningElevator.is_available ?
                                    <Button title={i18n.t('EditElevators.Disable')} titleStyle={styles.button} containerStyle={styles.buttonWrapper} buttonStyle={styles.buttonCont2} onPress={() => onDisable()}/>
                                    :
                                    <Button title={i18n.t('EditElevators.Enable')} titleStyle={styles.button} containerStyle={styles.buttonWrapper} buttonStyle={styles.buttonCont2} onPress={() => onDisable()}/>
                                :
                                    <Button title={i18n.t('EditElevators.Mixable')} disabled={true} disabledTitleStyle={styles.button} containerStyle={styles.buttonWrapper} disabledStyle={styles.buttonDisabled} />
                        }
                        { currElevator || beginningElevator ? 
                                    <Button title={i18n.t('EditElevators.Delete')} titleStyle={styles.button} containerStyle={styles.buttonWrapper} buttonStyle={styles.buttonCont3} onPress={() => onDelete()}/>
                                :
                                    <Button title={i18n.t('EditElevators.Delete')} disabled={true} disabledTitleStyle={styles.button} containerStyle={styles.buttonWrapper} disabledStyle={styles.buttonDisabled} />
                        }
                        <View style={styles.container}>
                            <Modal visible={deleteModal}>
                                <Spinner
                                    visible={spinner1}
                                    textContent={i18n.t('EditElevators.Deleting')}
                                    textStyle={styles.spinnerTextStyle}
                                />
                                <View style={styles.container}>
                                    <Text style={styles.label1}>{elevatorObject ? i18n.t('EditElevators.Delete') + " " +  elevatorObject.value : "You shouldn't be here" }</Text>
                                    <Button title={i18n.t('EditElevators.Confirm')} titleStyle={styles.button1} containerStyle={styles.buttonWrapper} buttonStyle={styles.buttonCont4} onPress={() => realDelete()}/>
                                    <Button title={i18n.t('EditElevators.Cancel')} titleStyle={styles.button1} containerStyle={styles.buttonWrapper} buttonStyle={styles.buttonCont5} onPress={() => setDeleteModal(false)}/>
                                </View>
                            </Modal>
                        </View>
                    </Form>
                </View>
            </View>
        );
    }
}