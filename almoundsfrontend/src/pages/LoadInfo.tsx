import React, {useState, useEffect} from 'react';
import { useFonts } from '@use-expo/font';
import { View, Text, Modal, StyleSheet, Dimensions, ScrollView, RefreshControl } from 'react-native';
import { Form, Input, Item, Label, Button } from 'native-base';
import { AppLoading } from 'expo';
import Header from '../components/Header';
import api from '../conf';

const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

function wait(timeout) {
    return new Promise(resolve => {
      setTimeout(resolve, timeout);
    });
  }

const styles = StyleSheet.create({
  button: {
    fontSize: 0.05 * width,
    fontFamily: "Quicksand-Medium",
    alignItems: 'center',
    textAlign: 'center',
    color: "#fff",
  },
  button1: {
    fontSize: 0.05 * width,
    fontFamily: "Quicksand-Medium",
    alignItems: 'center',
    textAlign: 'center',
    color: "#fff",
    width: "90%",
  },
  buttonCont: {
    top: "10%",
    width: "100%",
    backgroundColor: "#A8A8A8",
    flexDirection: "row",
    justifyContent: "center",
    borderRadius: .011 * height,
  },
  buttonCont1: {
    top: "10%",
    width: "80%",
    backgroundColor: "#A8A8A8",
    flexDirection: "row",
    alignSelf: 'center',
    justifyContent: "center",
    borderRadius: .011 * height,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    //marginTop: .1 * height,
    justifyContent: 'center',
    flexGrow: 1,
  },
  field: {
    fontFamily: "Quicksand-Bold",
  },
  form: {
      backgroundColor: "#fff",
      width: "90%",
      alignSelf: 'center',
      position: 'absolute',
      justifyContent: 'space-between'
  },
  label: {
    alignSelf: 'center',
    width: "103%",
  },
  label1: {
    alignSelf: 'center',
    width: "75%",
    textAlign: "center",
    fontSize: 0.06 * width,
    fontFamily: "Quicksand-Medium",
  },
  text: {
    fontFamily: 'Quicksand-Medium',
  },
  titleLabel: {
    alignSelf: 'center',
    fontSize: 0.13 * width,
    fontFamily: "Quicksand-Medium",
    bottom: "5%",
  },
});

export default function LoadInfo(props) {
    // Font
    const [isLoaded] = useFonts(customFonts);

    const [refreshing, setRefreshing] = React.useState(false);

    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        getCellInfo();
  
        wait(2000).then(() => setRefreshing(false));
    }, [refreshing])

    // Passed in ID
    const {cell} = props.route.params;

    // Information we will take from the database
    const [fullness, setFullness] = useState((cell.fullness * 25) + "%");
    const [shellType, setShellType] = useState(cell.inshell ? ("Inshell") : ("Meats"));
    const [handler, setHandler] = useState(cell.curr_handler);
    const [almondType, setAlmondType] = useState(cell.curr_almond);
    const [field, setField] = useState(cell.curr_field);
    const [grower, setGrower] = useState(cell.curr_grower);
    const [pile, setPile] = useState(cell.col > 8 ? ((String.fromCharCode("A".charCodeAt(0) + cell.col)) + cell.row) : ((String.fromCharCode("A".charCodeAt(0) + cell.col - 1)) + cell.row));

    // Modal toggler and setters
    const [modal, setModal] = useState(false);
    const showModal = () => {
        setModal(true);
    };
    const hideModal = () => {
        setModal(false);
    };

    // Function to get cell information
    async function getCellInfo() {
        let apiBaseUrl: string = '/api/grid_cells/findgridcellbyid';
        let payload = {
            params: {
                id: cell.id,
            }
        }
        await api.get(apiBaseUrl, payload)
            .then( function(response) {
                console.log("Got the correct cell");
                setHandler(response.data.grid_cell.curr_handler);
                setAlmondType(response.data.grid_cell.curr_almond);
                setField(response.data.grid_cell.curr_field);
                setGrower(response.data.grid_cell.curr_grower);
                (response.data.grid_cell.col > 8) ? setPile((String.fromCharCode("A".charCodeAt(0) + response.data.grid_cell.col)) + response.data.grid_cell.row) :
                setPile((String.fromCharCode("A".charCodeAt(0) + response.data.grid_cell.col - 1)) + response.data.grid_cell.row);
                setShellType(response.data.grid_cell.inshell ? "Inshell" : "Meats");
                setFullness(response.data.grid_cell.fullness * 25 + "%");
            })
            .catch( function(error) {
                console.log("There is something seriously wrong lol");
        });
    };

    // Empty a pile and return to the home screen with updates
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
                console.log("There is something seriously wrong lol");
        });
        hideModal();
        props.navigation.navigate('Home');
    };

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
                        <Label style={styles.titleLabel}>Stockpile {pile}</Label>
                        <View>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>Grower:</Label>
                                <Input style={styles.text} placeholder={grower} disabled={true} />
                            </Item>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>Variety:</Label>
                                <Input style={styles.text} placeholder={almondType} disabled={true} />
                            </Item>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>Fullness:</Label>
                                <Input style={styles.text} placeholder={fullness} disabled={true} />
                            </Item>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>Shell Type:</Label>
                                <Input style={styles.text} placeholder={shellType} disabled={true} />
                            </Item>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>Handler:</Label>
                                <Input style={styles.text} placeholder={handler} disabled={true} />
                            </Item>
                            <Item style={styles.label} disabled={true}>
                                <Label style={styles.field}>Field:</Label>
                                <Input style={styles.text} placeholder={field} disabled={true} />
                            </Item>
                            <Button style={styles.buttonCont} onPress={() => showModal()}>
                                <Text style={styles.button}>Empty Cell</Text>
                            </Button>
                            <Modal visible={modal}>
                                <View style={styles.container}>
                                    <Text style={styles.label1}>Pressing confirm will empty this stockpile so that this load is no longer on the grid.{"\n\n"}If you have clicked this by mistake, please click cancel and you can go back to viewing the information about this stockpile. </Text>
                                    <Button style={styles.buttonCont1} onPress={() => emptyPile()} >
                                        <Text style={styles.button1}>Confirm</Text>
                                    </Button>
                                    <Text></Text>
                                    <Button style={styles.buttonCont1} onPress={() => hideModal()} >
                                        <Text style={styles.button1}>Cancel</Text>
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