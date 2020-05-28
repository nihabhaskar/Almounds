import React, {useState} from 'react';
import { Form, Input, Item, Label, Button } from 'native-base';
import { View, Text, Modal, Alert } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Header from '../components/Header';
import { StyleSheet, Dimensions } from 'react-native';
import { AuthContext } from '../navigation/context';
import i18n, {changeLocaleLanguage} from '../locales/translations';
import { useFonts } from '@use-expo/font';
import { AppLoading } from 'expo';

const customFonts = {
    'Quicksand-Medium': require('../../assets/fonts/Quicksand-Medium.ttf'),
    'Quicksand-Bold': require('../../assets/fonts/Quicksand-Bold.ttf'),
};

let width = Dimensions.get('window').width;
let height = Dimensions.get('window').height;

export const styles = StyleSheet.create({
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
    alignItems: 'center',
    position: 'absolute',
    justifyContent: 'center',
    top: "25%",
  },
  button: {
    fontSize: 0.05 * width,
    fontFamily: "Quicksand-Medium",
    fontWeight: "500",
    alignItems: 'center',
    textAlign: 'center',
    color: "#fff",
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
  buttonCont: {
    top: "70%",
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
  buttonRow: {
    flexDirection: 'row',
    width: "100%",
    alignSelf: 'center',
  },
  field: {
    fontWeight: "bold",
    fontFamily: 'Quicksand-Medium',
  },
  label: {
    alignSelf: 'center',
    width: "104%",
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
    fontWeight: "500",
    textAlign: 'center',
  }
});

export default function AddElevator(props) {
    const { getCurrUser } = React.useContext(AuthContext);
    let user = getCurrUser();
    changeLocaleLanguage(user.language);

    const [isLoaded] = useFonts(customFonts);

    const [name, setName] = useState("");
    const [row, setRows] = useState(0);
    const [column, setColumns] = useState(0);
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
        if (name === '' || tempRows === '' || tempColumns === '') {
            createAlert(i18n.t('AddElevator.IncompleteAlertTitle'), i18n.t('AddElevator.IncompleteAlertBody'));
            return;
        }
        if (isNaN(parseInt(tempRows, 10))){
            createAlert(i18n.t('AddElevator.RowAlertTitle'), i18n.t('AddElevator.RowAlertBody'));
            return;
        } else {
            setRows(parseInt(tempRows, 10));
        }
        if (isNaN(parseInt(tempColumns, 10))){
            createAlert(i18n.t('AddElevator.ColAlertTitle'), i18n.t('AddElevator.ColAlertBody'));
            return;
        } else {
            setColumns(parseInt(tempColumns, 10));
        }
        setModal(true);
    }

    const onSubmit = () => {
        // TODO: need to be completed for functionality
        props.navigation.navigate('Manage Elevators');
    }

    const hideModal = () => {
        // TODO: need to be completed for functionality
        setModal(false);
    }
    if (!isLoaded) {
        return <AppLoading/>
    } else {
        return (
            <View style={{flex: 1}}>
                <Header {...props} name="Add Elevator" type="md-arrow-round-back"/>
                <KeyboardAwareScrollView 
                    style={{ backgroundColor: '#874c16' }}
                    resetScrollToCoords={{ x: 0, y: 0 }}
                    contentContainerStyle={styles.container}
                    scrollEnabled={false}>
                    <Form style={styles.form}>
                        <Label style={styles.titleLabel}>Enter Elevator Information</Label>
                        <Item style={styles.label}>
                            <Label style={styles.field}>Name:</Label>
                            <Input style={styles.text} placeholder="Num1" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setName(text)} />
                        </Item>
                        <Item style={styles.label}>
                            <Label style={styles.field}>Grid Row Location:</Label>
                            <Input style={styles.text} placeholder="9" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTempRows(text)} />
                        </Item>
                        <Item style={styles.label}>
                            <Label style={styles.field}>Grid Column Location:</Label>
                            <Input style={styles.text} placeholder="3" returnKeyType="done" autoCapitalize="none" autoCorrect={false} onChangeText={(text) => setTempColumns(text)} />
                        </Item>
                        <View style={styles.buttonRow}>
                            <Button style={styles.buttonCont} onPress={() => showModal()} >
                                <Text style={styles.button}>Submit</Text>
                            </Button>
                        </View>
                        <Modal visible={modal}>
                                <View style={styles.container}>
                                    <Text style={styles.label1}>Are you sure that you want to create the {name} Elevator with {tempRows} rows and {tempColumns} columns? </Text>
                                    <Button style={styles.buttonCont1} onPress={() => onSubmit()} >
                                        <Text style={styles.button1}>Add {name}</Text>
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
}