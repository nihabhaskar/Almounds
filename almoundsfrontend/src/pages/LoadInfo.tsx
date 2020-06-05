import React, { useState } from 'react';
import { useFonts } from '@use-expo/font';
import { View, Text, Modal, StyleSheet, Dimensions, ScrollView, RefreshControl } from 'react-native';
import { Form, Input, Item, Label } from 'native-base';
import { Button } from 'react-native-elements';
import { AppLoading } from 'expo';
import { AuthContext } from '../navigation/context';
import Header from '../components/Header';
import api from '../conf';
import { showMessage, hideMessage } from "react-native-flash-message";
import i18n, {changeLocaleLanguage} from '../locales/translations';

// Fonts imported from ttf files. 
const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
    'Quicksand-SemiBold': require('../../assets/fonts/Quicksand-SemiBold.ttf'),
};

// Wait for things to reload
function wait(timeout) {
    return new Promise(resolve => {
      setTimeout(resolve, timeout);
    });
}

// Define height and width of screen for proportions
let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

// Styles throughout the file
const styles = StyleSheet.create({
    notif: {
        fontFamily: "Quicksand-Medium"
    },
    notiftitle: {
      fontFamily: "Quicksand-Bold"
    },
    confirmButton: {
        backgroundColor: "#24E056",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    cancelButton: {
        backgroundColor: "#EB2E00",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    emptyButton: {
        backgroundColor: "#4DC1F7",
        borderRadius: 0.03 * height,
        height: 0.06 * height,
    },
    buttonWrapper: {
        marginTop: "6%",
        width: "85%",
        alignSelf: 'center',
    },
    buttonText: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        textAlign: 'center',
        color: "#FFFFFF",
    },
    // Full screen
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    // Full screen container - scrollview
    contentContainer: {
        justifyContent: 'center',
        flexGrow: 1,
    },
    // Modal
    modal: {
        backgroundColor: '#fff',
        justifyContent: 'center',
        //alignItems: 'center',
        flexGrow: 1,
    },
    // Field names
    field: {
        fontFamily: "Quicksand-Bold",
    },
    // Entry form
    form: {
        backgroundColor: "#fff",
        width: "90%",
        alignSelf: 'center',
        position: 'absolute',
        justifyContent: 'space-between',
        paddingBottom: '30%',
    },
    // Labels for each field
    label: {
        alignSelf: 'center',
        width: "100%",
    },
    // Modal text
    modalText: {
        alignSelf: 'center',
        width: "75%",
        textAlign: "center",
        fontSize: 0.06 * width,
        fontFamily: "Quicksand-Medium",
    },
    // Stockpile title
    title: {
        alignSelf: 'center',
        textAlign: 'center',
        fontSize: 0.12 * width,
        fontFamily: "Quicksand-SemiBold",
        bottom: "5%",
    },
    text: {
        fontFamily: "Quicksand-Medium"
    }
});

export default function LoadInfo(props) {
    // Refreshing, Font, and User Information
    const [isLoaded] = useFonts(customFonts);
    const [refreshing, setRefreshing] = React.useState(false);
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language)

    // Passed in cell object
    const {cell} = props.route.params;

    // Information from the cell object to be initialized
    const [fullness, setFullness] = useState((cell.fullness * 25) + "%");
    const [shellType, setShellType] = useState(cell.inshell ? (i18n.t('LoadInfo.Outshell')) : (i18n.t('LoadInfo.Inshell')));
    const [handler, setHandler] = useState(cell.curr_handler);
    const [almondType, setAlmondType] = useState(cell.curr_almond);
    const [field, setField] = useState(cell.curr_field);
    const [grower, setGrower] = useState(cell.curr_grower);
    const [pile, setPile] = useState(cell.col > 8 ? ((String.fromCharCode("A".charCodeAt(0) + cell.col)) + cell.row) : ((String.fromCharCode("A".charCodeAt(0) + cell.col - 1)) + cell.row));

    // Modal toggler
    const [modal, setModal] = useState(false);

    // Refreshing Logic
    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        getCellInfo();
        wait(2000).then(() => setRefreshing(false));
    }, [refreshing])

    // Modal logic
    const showModal = () => {
        setModal(true);
    };
    const hideModal = () => {
        setModal(false);
    };

    // Get cell information
    async function getCellInfo() {
        let apiBaseUrl: string = '/api/grid_cells/findgridcellbyid';
        let payload: object = {
            params: {
                id: cell.id,
            }
        }
        await api.get(apiBaseUrl, payload)
            .then( function(response) {
                console.log("Got the correct cell");
                // Set information for the load
                setHandler(response.data.grid_cell.curr_handler);
                setAlmondType(response.data.grid_cell.curr_almond);
                setField(response.data.grid_cell.curr_field);
                setGrower(response.data.grid_cell.curr_grower);
                setPile((response.data.grid_cell.col > 8) ? ((String.fromCharCode("A".charCodeAt(0) + response.data.grid_cell.col) + response.data.grid_cell.row)) : ((String.fromCharCode("A".charCodeAt(0) + response.data.grid_cell.col - 1)) + response.data.grid_cell.row));
                setShellType(response.data.grid_cell.inshell ? (i18n.t('LoadInfo.Outshell')) : (i18n.t('LoadInfo.Inshell')));
                setFullness(response.data.grid_cell.fullness * 25 + "%");
            })
            .catch( function(error) {
                console.log("Invalid cell was passed");
        });
    };

    // Empty a pile and return to the home screen
    async function emptyPile() {
        let apiBaseUrl: string = '/api/grid_cells/emptycell';
        let payload : object = {
            id: cell.id,
        }
        await api.put(apiBaseUrl, payload)
            .then( function(response) {
                console.log("Emptied the correct cell");
            })
            .catch( function(error) {
                console.log("Invalid cell was passed");
        });
        hideModal();
        showMessage({
            message: i18n.t('LoadInfo.EmptyS'),
            description: i18n.t('LoadInfo.Emptied') + pile,
            type: "success",
            textStyle: styles.notif,
            titleStyle: styles.notiftitle,
        });
        props.navigation.navigate('Home');
    };

    // Empty button only if the user is an admin
    function Empty() {
        if (user.role === "admin") {
            return (
                <Button title={i18n.t('LoadInfo.EmptyCell')} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.emptyButton} onPress={() => showModal()}/>
            );
        } else {
            return (
                <></>
            );
        }
    }

    // Render information about the individual cell
    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            <View style={{flex: 1}}>
                <Header {...props} name={i18n.t('LoadInfo.Header')} type="md-arrow-round-back"/>
                <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                    }>
                    <Form style={styles.form}>
                        <Label style={styles.title}>{i18n.t('LoadInfo.Title')}{pile}</Label>
                        <View>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>{i18n.t('LoadInfo.Grower')}</Label>
                                <Input style={styles.text} placeholder={grower} disabled={true} />
                            </Item>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>{i18n.t('LoadInfo.Field')}</Label>
                                <Input style={styles.text} placeholder={field} disabled={true} />
                            </Item>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>{i18n.t('LoadInfo.Variety')}</Label>
                                <Input style={styles.text} placeholder={almondType} disabled={true} />
                            </Item>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>{i18n.t('LoadInfo.Fullness')}</Label>
                                <Input style={styles.text} placeholder={fullness} disabled={true} />
                            </Item>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>{i18n.t('LoadInfo.ShellType')}</Label>
                                <Input style={styles.text} placeholder={shellType} disabled={true} />
                            </Item>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>{i18n.t('LoadInfo.Handler')}</Label>
                                <Input style={styles.text} placeholder={handler} disabled={true} />
                            </Item>
                            <Empty/>
                            <Modal visible={modal}>
                                <View style={styles.modal}>
                                    <Text style={styles.title}>{i18n.t('LoadInfo.ConfTitle')}</Text>
                                    <Text style={styles.modalText}>{i18n.t('LoadInfo.Confirmation')}</Text>
                                    <Button title={i18n.t('LoadInfo.Confirm')} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.confirmButton} onPress={() => emptyPile()}/>
                                    <Button title={i18n.t('LoadInfo.Cancel')} titleStyle={styles.buttonText} containerStyle={styles.buttonWrapper} buttonStyle={styles.cancelButton} onPress={() => hideModal()}/>
                                </View>
                            </Modal>
                        </View>
                    </Form>
                </ScrollView>
            </View>
        );
    };
};