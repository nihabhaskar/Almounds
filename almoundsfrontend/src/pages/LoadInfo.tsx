import React, { useState } from 'react';
import { useFonts } from '@use-expo/font';
import { View, Text, Modal, StyleSheet, Dimensions, ScrollView, RefreshControl } from 'react-native';
import { Form, Input, Item, Label, Button } from 'native-base';
import { AppLoading } from 'expo';
import { AuthContext } from '../navigation/context';
import Header from '../components/Header';
import api from '../conf';
import { showMessage, hideMessage } from "react-native-flash-message";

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
    // Confirm button
    confirmContainer: {
        top: "10%",
        width: "80%",
        backgroundColor: "#24E056",
        flexDirection: "row",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
        marginBottom: .03 * height,
    },
    // Cancel button
    cancelContainer: {
        top: "10%",
        width: "80%",
        backgroundColor: "#E03024",
        flexDirection: "row",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
    },
    // Empty button
    emptyContainer: {
        top: "10%",
        width: "80%",
        backgroundColor: "#4DC1F7",
        flexDirection: "row",
        alignSelf: 'center',
        justifyContent: "center",
        borderRadius: .02 * height,
    },
    // Button text
    buttonText: {
        fontSize: 0.05 * width,
        fontFamily: "Quicksand-Bold",
        alignItems: 'center',
        textAlign: 'center',
        color: "#fff",
        width: "90%",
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
        justifyContent: 'space-between'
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
        fontSize: 0.13 * width,
        fontFamily: "Quicksand-SemiBold",
        bottom: "5%",
    },
});

export default function LoadInfo(props) {
    // Refreshing, Font, and User Information
    const [isLoaded] = useFonts(customFonts);
    const [refreshing, setRefreshing] = React.useState(false);
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();

    // Passed in cell object
    const {cell} = props.route.params;

    // Information from the cell object to be initialized
    const [fullness, setFullness] = useState((cell.fullness * 25) + "%");
    const [shellType, setShellType] = useState(cell.inshell ? ("Inshell") : ("Meats"));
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
                setShellType(response.data.grid_cell.inshell ? "Inshell" : "Meats");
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
            message: "Empty Success",
            description: "Emptied stockpile " + pile,
            type: "success"
        });
        props.navigation.navigate('Home');
    };

    // Empty button only if the user is an admin
    function Empty() {
        if (user.role === "admin") {
            return (
                <Button style={styles.emptyContainer} onPress={() => showModal()}>
                    <Text style={styles.buttonText}>Empty Cell</Text>
                </Button>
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
                <Header {...props} name="Stockpile Information" type="md-arrow-round-back"/>
                <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                    }>
                    <Form style={styles.form}>
                        <Label style={styles.title}>Stockpile {pile}</Label>
                        <View>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>Grower:</Label>
                                <Input placeholder={grower} disabled={true} />
                            </Item>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>Field:</Label>
                                <Input placeholder={field} disabled={true} />
                            </Item>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>Variety:</Label>
                                <Input placeholder={almondType} disabled={true} />
                            </Item>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>Fullness:</Label>
                                <Input placeholder={fullness} disabled={true} />
                            </Item>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>Shell Type:</Label>
                                <Input placeholder={shellType} disabled={true} />
                            </Item>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>Handler:</Label>
                                <Input placeholder={handler} disabled={true} />
                            </Item>
                            <Empty/>
                            <Modal visible={modal}>
                                <View style={styles.modal}>
                                    <Text style={styles.modalText}>Pressing confirm will empty this stockpile on the grid.{"\n\n"}Please ensure that you want to empty the entire stockpile of all its loads.</Text>
                                    <Button style={styles.confirmContainer} onPress={() => emptyPile()} >
                                        <Text style={styles.buttonText}>Confirm</Text>
                                    </Button>
                                    <Button style={styles.cancelContainer} onPress={() => hideModal()} >
                                        <Text style={styles.buttonText}>Cancel</Text>
                                    </Button>
                                </View>
                            </Modal>
                        </View>
                    </Form>
                </ScrollView>
            </View>
        );
    };
};