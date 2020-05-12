import React from 'react';
import { Form, Input, Item, Label, Button } from 'native-base';
import { StyleSheet, View, Text } from 'react-native';
import Header from '../components/Header';
import { styles } from '../style/LoadInfoStyle';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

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
    let hullerID = "A562#13"

    const confirmEmpty = () => {
        // TODO: need to be completed for functionality

        props.navigation.navigate('Home');
    }

    return (
            <View style={{flex: 1}}>
                <Header {...props} name="Load Info!" type="md-arrow-round-back"/>
                <KeyboardAwareScrollView 
                    style={{ backgroundColor: '#874c16' }}
                    resetScrollToCoords={{ x: 0, y: 0 }}
                    contentContainerStyle={styles.container}
                    scrollEnabled={false}>
                    <Form style={styles.form}>
                        <Label style={styles.titleLabel}>Stockpile {cellNumber}</Label>
                        <View>
                            <Item FloatingLabel style={styles.label} disabled={true}>
                                <Label>Grower:</Label>
                                <Input placeholder={grower} disabled={true} />
                            </Item>
                            <Item FloatingLabel style={styles.label} disabled={true}>
                                <Label>Almond Type:</Label>
                                <Input placeholder={almondType} disabled={true} />
                            </Item>
                            <Item FloatingLabel style={styles.label} disabled={true}>
                                <Label>Fullness:</Label>
                                <Input placeholder={fullness} disabled={true} />
                            </Item>
                            <Item FloatingLabel style={styles.label} disabled={true}>
                                <Label>Huller Ticket:</Label>
                                <Input placeholder={hullerID} disabled={true} />
                            </Item>
                            <Button style={styles.buttonCont} onPress={() => confirmEmpty()} >
                                <Text style={styles.button}>Confirm Empty Stockpile</Text>
                            </Button>
                        </View>
                    </Form>
            </KeyboardAwareScrollView>
        </View>
    );
};