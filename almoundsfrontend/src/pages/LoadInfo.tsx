import React, {useState} from 'react';
import { Form, Input, Item, Label, Button } from 'native-base';
import { View, Text, Modal } from 'react-native';
import Header from '../components/Header';
import { styles } from '../style/LoadInfoStyle';

export default function LoadInfo(props) { 

    // TODO: use props and data about grid to complete functionality
    // use GRID_CELL: id for "cellNumber" instead of all these vars
    let row = 1;
    let column = 3;
    let totalCols = 100;
    let cellNumber = row * totalCols + column;

    // TODO: find all load info to complete functionality
    let grower = "Tiffany";
    let almondType = "Marcona";
    let fullness = "50%";
    let hullerID = "A562#13";
    let shell = "Outshell";

    const [modal, setModal] = useState(false);

    const showModal = () => {
        // TODO: need to be completed for functionality
        setModal(true);
    }

    const emptyPile = () => {
        // TODO: need to be completed for functionality
        setModal(false);
        props.navigation.navigate('Home');
    }

    const hideModal = () => {
        // TODO: need to be completed for functionality
        setModal(false);
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Stockpile Information" type="md-arrow-round-back"/>
            <View style={styles.container}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Stockpile {cellNumber}</Label>
                    <View>
                        <Item style={styles.label} disabled={true}>
                            <Label style={styles.field}>Grower:</Label>
                            <Input style={styles.text} placeholder={grower} disabled={true} />
                        </Item>
                        <Item style={styles.label} disabled={true}>
                            <Label style={styles.field}>Almond Type:</Label>
                            <Input style={styles.text} placeholder={almondType} disabled={true} />
                        </Item>
                        <Item style={styles.label} disabled={true}>
                            <Label style={styles.field}>Fullness:</Label>
                            <Input style={styles.text} placeholder={fullness} disabled={true} />
                        </Item>
                        <Item style={styles.label} disabled={true}>
                            <Label style={styles.field}>Huller Ticket:</Label>
                            <Input style={styles.text} placeholder={hullerID} disabled={true} />
                        </Item>
                        <Item style={styles.label} disabled={true}>
                            <Label style={styles.field}>Shell Type:</Label>
                            <Input style={styles.text} placeholder={shell} disabled={true} />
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