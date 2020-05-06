import React, {useState} from 'react';
import { Form, Input, Item, Label, Button, CheckBox, Body, ListItem } from 'native-base';
import { StyleSheet, View, Text, Modal} from 'react-native';
import { styles } from '../style/GetNewDropOffStyle';

export default function GetNewDropOff(props) { 

    const [showObtainModal, setObtainModal] = useState(false);
    const [showConfirmModal, setConfirmModal] = useState(true);
    const [showNoModal, setNoModal] = useState(false);

    /* TODO: check for need to obtain or drop off load 
     * to produce full functionality - can only be one or other*/
    let obtain = false;
    let needConfirmDrop = false;

    let grower = "hello";
    let almondType = "before";
    let license = "lies";
    let stockpile = "stock";

   /* if(obtain) {
        setObtainModal(true);

    }
    
    if (needConfirmDrop) {
        setConfirmModal(true);
        // TODO: obtain data for previous load
        grower = "Tiffany";
        almondType = "Other";
        license = "7654321";
        /* TODO: use GRID_CELL: id ?, otherwise calc using row and col 
         * (row * totalCols + column) */
       /* stockpile = "8";
    }

    if(!obtain && !needConfirmDrop) {
        setNoModal(true);
    } */

    const onConfirm = () => {
        // TODO: need to be completed for functionality

        setConfirmModal(false);
        setObtainModal(true);
        props.navigation.navigate('Home');
    }
    const goHome = () => {
        // TODO: need to be completed for functionality

        setConfirmModal(false);
        setObtainModal(true);
        props.navigation.navigate('Home');
    }

    const getNewDropOff = () => {
        // TODO: get data for new load for functionality
        grower = "Savannah";
        almondType = "Marcona";
        license = "1234567";
        /* TODO: use GRID_CELL: id ?, otherwise calc using row and col 
         * (row * totalCols + column) */
        stockpile = "307";

        setObtainModal(false);
        setConfirmModal(true);

    }

    return (
        <View style={styles.container}>
            <Modal visible={showObtainModal}>
                <View style={styles.container}>
                    <Form style={styles.form}>
                        <View style={styles.RowInput}>
                        </View>
                        <Button style={styles.buttonCont} onPress={() => getNewDropOff()} >
                            <Text style={styles.button}>New Drop Off</Text>
                        </Button>
                        <Text></Text>
                        <Button style={styles.buttonCont} onPress={() => goHome()} >
                            <Text style={styles.button}>Go Home</Text>
                        </Button>
                    </Form>
                </View>
            </Modal>
            <View style={styles.container}>
                <Modal visible={showConfirmModal}>
                    <View style={styles.container}>
                        <Form style={styles.form}>
                            <Label style={styles.titleLabel}>Stockpile {stockpile}</Label>
                            <Text></Text>
                            <Text></Text>
                            <View style={styles.RowInput}>
                                <Item FloatingLabel style={styles.label} disabled={true}>
                                    <Label>Grower:</Label>
                                    <Input placeholder={grower} disabled={true} />
                                </Item>
                            </View>
                            <View style={styles.RowInput}>
                                <Item FloatingLabel style={styles.label} disabled={true}>
                                    <Label>Almond Type:</Label>
                                    <Input placeholder={almondType} disabled={true}  />
                                </Item>
                            </View>
                            <View style={styles.RowInput}>
                                <Item FloatingLabel style={styles.label} disabled={true}>
                                    <Label>License:</Label>
                                    <Input placeholder={license} disabled={true}  />
                                </Item>
                            </View>
                            <Button style={styles.buttonCont} onPress={() => onConfirm()} >
                                <Text style={styles.button}>Confirm Drop Off</Text>
                            </Button>
                        </Form>
                    </View>
                </Modal>
            </View>
            <View style={styles.container}>
                <Modal visible={showNoModal}>
                    <View style={styles.container}>
                        <Form style={styles.form}>
                            <Label style={styles.titleLabel}>No loads need to be dropped off at the moment.</Label>
                        </Form>
                    </View>
                </Modal>
            </View>
        </View>
    );
};