import React, { useState } from 'react';
import { Form, Label, Button, Text } from 'native-base';
import { View, Alert, Modal, StyleSheet, Dimensions } from 'react-native';
import { Dropdown } from 'react-native-material-dropdown';
import Header from '../components/Header';
import { AuthContext } from '../navigation/context';
import i18n, {changeLocaleLanguage} from '../locales/translations';
import { useFocusEffect } from '@react-navigation/native';
import api from '../conf';
import { useFonts } from '@use-expo/font';
import { AppLoading } from 'expo';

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
      form: {
          backgroundColor: "#fff",
          width: "90%",
          alignSelf: 'center',
          position: 'absolute',
          bottom: "48%",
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
          top: "70%",
          width: "100%",
          backgroundColor: "#A8A8A8",
          flexDirection: "row",
          justifyContent: "center",
          borderRadius: .011 * height,
      },
      buttonRow: {
        flexDirection: 'row',
        marginTop: '5%',
        width: "100%",
        alignSelf: 'center',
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
        fontSize: 0.13 * width,
        fontFamily: "Quicksand-Medium",
        fontWeight: "500",
      }, 
      label1: {
        alignSelf: 'center',
        width: "75%",
        textAlign: "center",
        fontSize: 0.06 * width,
        fontFamily: "Quicksand-Medium",
     },
     buttonCont1: {
      marginLeft: 0.009 * width,
      top: '3%',
      left: '.25%',
      width: "90%",
      backgroundColor: "#A8A8A8",
      alignSelf: 'center',
      justifyContent: "center",
      borderRadius: .011 * height,
     },
     button1: {
      fontSize: 0.05 * width,
      fontFamily: "Quicksand-Medium",
      fontWeight: "500",
      alignItems: 'center',
      textAlign: 'center',
      color: "#fff",
      width: "90%",
    },
});

export default function EditElevators(props) {
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language);
    const [isLoaded] = useFonts(customFonts);

    const [allElevators, setAllElevators] = useState([])
    const [deleteModal, setDeleteModal] = useState(false);
    const [disableModal, setDisableModal] = useState(false);
    const [whichDeleted, setWhichDeleted] = useState(-1);
    const [whichDisabled, setWhichDisabled] = useState(-1)
    const [activeButton, setActiveButton] = useState(false);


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
        }, [whichDeleted, whichDisabled])
    );

    let { elevatorName } = props.route.params;
    let gridValue = -1;

    const [elevator, setElevator] = useState("SR-" + elevatorName);
    const [elevatorObject, setElevatorObject] = useState(elevatorName ? allElevators.find(item => item.id == elevatorName) : null);

    const createAlert = () =>
    Alert.alert(
        i18n.t('EditElevators.AlertTitle'),
        i18n.t('EditElevators.AlertBody'),
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );


    const onConfirm = async () => {
        if (elevator === "") {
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
    }

    const onDisable = () => {
        if (elevator === "") {
            createAlert();
            return;
        }
        setElevatorObject(allElevators.find(item => item.value === elevator));
        setDisableModal(true);
    }

    const onDelete = () => {
        if (elevator === "") {
            createAlert();
            return;
        }
        setElevatorObject(allElevators.find(item => item.value === elevator));
        setDeleteModal(true);
    }

    const reEnable = async () => {
        let shouldUpdate = 1;
        setActiveButton(true);
        if (elevatorObject.is_available) {
            Alert.alert("Updating", "Please Wait");
            let apiCellUrl: string = '/api/grid_cells/findgridcellbyid';
            await api.get(apiCellUrl, { params: {id: elevatorObject.grid_cell}})
            .then(async function(response) {
                let apiBlockedUrl: string = '/api/grid_cells/findblockedcellsofgrid';
                await api.get(apiBlockedUrl)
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
                            break;
                        }
                    }
                    if (realIndex === -1 || newArray.length == 0) {
                        Alert.alert("Sorry all disabled cells have elevators", "Please delete a disabled elevator to mark this elevator as disabled or move this disabled elevator to a different grid")
                        shouldUpdate = 0;
                        setActiveButton(false)
                    } else {
                        let apiBaseUrl: string = '/api/elevators/moveelevator'
                        let payload : object = {
                            "grid_cell": realIndex,
                            "id": elevatorObject.id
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
            })
        };
        if (shouldUpdate) {
            let apiBaseUrl: string = '/api/elevators/updateavailability'
            let payload : object = {
                "is_available": !elevatorObject.is_available,
                "id": elevatorObject.id
            };
            await api.put(apiBaseUrl, payload)
                .then( function(response) {
                    console.log("Elevator is updated");
                })
                .catch(function(error) {
                    console.log("Elevator is not updated");
                })
            allElevators.find(function(item) {
                if (item.id === elevatorObject.id) {
                    item.is_available = !(elevatorObject.is_available)
                    setElevatorObject(item)
                } else {
                    item.is_available
                }
            });
            setActiveButton(false)
            setAllElevators(allElevators);
            setWhichDisabled(elevatorObject.id)
            setDisableModal(false);
        }
    }

    const realDelete = async () => {
        setActiveButton(true);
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
        setElevator("");
        setActiveButton(false)
        setDeleteModal(false);
    } 
    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            
            <View style={{flex: 1}}>
                <Header {...props} name={i18n.t('EditElevators.Header')} type="md-arrow-round-back"/>
                <View style={styles.container}>
                    <Form style={styles.form}>
                        <Label style={styles.titleLabel}>{i18n.t('EditElevators.Select')}</Label>
                        <Dropdown style={styles.label} overlayStyle={styles.overlay} labelTextStyle={styles.label} itemTextStyle={styles.label} value={elevator != "SR-" ? elevator : ""} label={i18n.t('EditElevators.Dropdown')} data={allElevators} onChangeText={(value) => setElevator(value)} />
                        <View style={styles.buttonRow}>
                            <Button style={styles.buttonCont} onPress={() => onConfirm()} >
                                <Text style={styles.button}>Move Elevator</Text>
                            </Button>
                        </View>
                        <View style={styles.buttonRow}>
                            <Button style={styles.buttonCont} onPress={() => onDisable()} >
                                <Text style={styles.button}>Enable/Disable Elevator</Text>
                            </Button>
                        </View>
                        <View style={styles.buttonRow}>
                            <Button style={styles.buttonCont} onPress={() => onDelete()} >
                                <Text style={styles.button}>Delete Elevator</Text>
                            </Button>
                        </View>
                        <View style={styles.container}>
                            <Modal visible={disableModal}>
                                <View style={styles.container}>
                                        <Text style={styles.label1}>{elevatorObject ? (elevatorObject.is_available ? "Are you sure you want to disable elevator " + elevatorObject.value :
                                        "Are you sure you want to re-enable elevator " + elevatorObject.value) : "You shouldn't be here"}</Text>
                                        <Button style={styles.buttonCont1} disabled={activeButton} onPress={() => reEnable()} >
                                            <Text style={styles.button1}>Confirm</Text>
                                        </Button>
                                        <Text></Text>
                                        <Button style={styles.buttonCont1} disabled={activeButton} onPress={() => setDisableModal(false)} >
                                            <Text style={styles.button1}>Cancel</Text>
                                        </Button>
                                </View>
                            </Modal>
                        </View>
                        <View style={styles.container}>
                            <Modal visible={deleteModal}>
                                <View style={styles.container}>
                                    <Text style={styles.label1}>{elevatorObject ? "Are you sure you want to delete elevator " +  elevatorObject.value : "You shouldn't be here" }</Text>
                                    <Button style={styles.buttonCont1} disabled={activeButton} onPress={() => realDelete()} >
                                        <Text style={styles.button1}>Confirm</Text>
                                    </Button>
                                    <Text></Text>
                                    <Button style={styles.buttonCont1} disabled={activeButton} onPress={() => setDeleteModal(false)} >
                                        <Text style={styles.button1}>Cancel</Text>
                                    </Button>
                                </View>
                            </Modal>
                        </View>
                    </Form>
                </View>
            </View>
        );
    }
}