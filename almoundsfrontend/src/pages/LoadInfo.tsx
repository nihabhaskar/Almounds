import React, {useState, useEffect} from 'react';
import { Form, Input, Item, Label, Button } from 'native-base';
import { View, Text, Modal } from 'react-native';
import Header from '../components/Header';
import { styles } from '../style/LoadInfoStyle';
import api from '../conf';

export default function LoadInfo(props) {
    const {id} = props.route.params;
    const [fullness, setFullness] = useState("");
    const [shellType, setShellType] = useState("");
    const [handler, setHandler] = useState("");
    const [almondType, setAlmondType] = useState("");
    const [field, setField] = useState("");
    const [grower, setGrower] = useState("");
    const [pile, setPile] = useState("");

    useEffect(() => {
        let apiBaseUrl: string = '/api/grid_cells/findgridcellbyid';
        console.log(id);
        let payload = {
            params: {
                id: id,
            }
        }
        async function getCellInfo () {
            await api.get(apiBaseUrl, payload)
            .then( function(response) {
                console.log("Got the correct cell");
                setHandler(response.data.grid_cell.curr_handler);
                setAlmondType(response.data.grid_cell.curr_almond);
                setField(response.data.grid_cell.curr_field);
                setGrower(response.data.grid_cell.curr_grower);
                setPile((String.fromCharCode("A".charCodeAt(0) + response.data.grid_cell.col - 1)) + response.data.grid_cell.row);
                setShellType(response.data.grid_cell.inshell ? "Inshell" : "Meats");
                setFullness(response.data.grid_cell.fullness === 0 ? "0%" :
                (response.data.grid_cell.fullness === 1 ? "25%" :
                (response.data.grid_cell.fullness === 2 ? "50%" :
                (response.data.grid_cell.fullness === 3 ? "75%" : "100%" ))));
            })
            .catch( function(error) {
                console.log("There is something seriously wrong lol");
            });
        };
        getCellInfo();
    }, []);

    const [modal, setModal] = useState(false);

    const showModal = () => {
        setModal(true);
    };

    const hideModal = () => {
        setModal(false);
    };

    async function emptyPile() {
        let apiBaseUrl: string = '/api/grid_cells/emptycell';
        let payload : object = {
            id: id,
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

    if (fullness === "0%") {
        return (
            <View style={{flex: 1}}>
                <Header {...props} name="Stockpile Information" type="md-arrow-round-back"/>
                <View style={styles.container}>
                    <Text>This cell is empty!</Text>
                </View>
            </View>
        )
    } else {
        return (
            <View style={{flex: 1}}>
                <Header {...props} name="Stockpile Information" type="md-arrow-round-back"/>
                <View style={styles.container}>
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
                                <Text style={styles.button}>Nothing At This Spot?</Text>
                            </Button>
                            <Modal visible={modal}>
                                <View style={styles.container}>
                                    <Text style={styles.label1}>Pressing confirm will empty this stockpile so that this load is no longer on the grid.{"\n\n"}If you have clicked this by mistake, please click cancel and you can go back to viewing the information about this stockpile. </Text>
                                    <Button style={styles.buttonCont1} onPress={() => emptyPile()} >
                                        <Text style={styles.button1}>Empty Stockpile</Text>
                                    </Button>
                                    <Text></Text>
                                    <Button style={styles.buttonCont1} onPress={() => hideModal()} >
                                        <Text style={styles.button1}>Cancel</Text>
                                    </Button>
                                </View>
                            </Modal>
                        </View>
                    </Form>
                </View>
            </View>
        );
    };
};