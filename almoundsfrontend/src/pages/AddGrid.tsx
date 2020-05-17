import React, {useState} from 'react';
import { Form, Input, Item, Label, Button } from 'native-base';
import { View, Text, Modal, Alert, TextInput } from 'react-native';
import { styles } from '../style/AddGridStyle';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Header from '../components/Header';

export default function AddGrid(props) {
    const [location, setLocation] = useState('');
    const [rows, setRows] = useState(0);
    const [columns, setColumns] = useState(0);
    const [tempRows, setTempRows] = useState('');
    const [tempColumns, setTempColumns] = useState('');
    const [modal, setModal] = useState(false);

    const createAlert = (title:string, body:string) =>
    Alert.alert(
      title,
      body,
      [
        { text: "OK", onPress: () => console.log("OK Pressed") }
      ],
      { cancelable: false }
    );

    const showModal = () => {
        // TODO: need to be completed for functionality
        if (location === '') {
            createAlert("Missing Location", "You can't add a grid without specifying a location!");
            return;
        }
        if (tempRows === '') {
            createAlert("Missing Rows", "You can't add a grid without specifying a number of rows!");
            return;
        }
        if (tempColumns ==='') {
            createAlert("Missing Columns", "You can't add a grid without specifying a number of columns!");
            return;
        }
        if (isNaN(parseInt(tempRows, 10))){
            createAlert("Rows is not a number", "Your number of rows must be a number!");
            return;
        } else {
            setRows(parseInt(tempRows, 10));
        }
        if (isNaN(parseInt(tempColumns, 10))){
            createAlert("Columns is not a number", "Your number of columns must be a number!");
            return;
        } else {
            setColumns(parseInt(tempColumns, 10));
        }
        setModal(true);
    }

    const hideModal = () => {
        // TODO: need to be completed for functionality
        setModal(false);
    }

    const onSubmit = () => {
        // TODO: need to be completed for functionality
        props.navigation.navigate('Manage Grids');
    }

    return (
        <View style={{flex: 1}}>
            <Header {...props} name="Add Grid" type="md-arrow-round-back"/>
            <KeyboardAwareScrollView 
                style={{ backgroundColor: '#ffffff' }}
                resetScrollToCoords={{ x: 0, y: 0 }}
                contentContainerStyle={styles.container}
                scrollEnabled={true}>
                <Form style={styles.form}>
                    <Label style={styles.titleLabel}>Enter New Grid Information</Label>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Location:</Label>
                        <Input style={styles.text} placeholder="South" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setLocation(text)} />
                    </Item>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Number of Rows:</Label>
                        <Input style={styles.text} placeholder="9" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTempRows(text)} />
                    </Item>
                    <Item style={styles.label}>
                        <Label style={styles.field}>Number of Columns:</Label>
                        <Input style={styles.text} placeholder="9" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTempColumns(text)} />
                    </Item>
                    <View style={styles.buttonRow}>
                        <Button style={styles.buttonCont} onPress={() => showModal()} >
                            <Text style={styles.button}>Submit</Text>
                        </Button>
                    </View>
                    <Modal visible={modal}>
                            <View style={styles.container}>
                                <Text style={styles.label1}>Are you sure that you want to create the {location} Grid with {rows} rows and {columns} columns? </Text>
                                <Button style={styles.buttonCont1} onPress={() => onSubmit()} >
                                    <Text style={styles.button1}>Add {location}</Text>
                                </Button>
                                <Text></Text>
                                <Button style={styles.buttonCont1} onPress={() => hideModal()} >
                                    <Text style={styles.button1}>Oops, that was a mistake!</Text>
                                </Button>
                            </View>
                    </Modal>
                </Form>
            </KeyboardAwareScrollView>
        </View>
    );
}